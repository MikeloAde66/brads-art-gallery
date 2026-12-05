import { createHmac, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import type { FinerWorksLineItem } from '@/lib/pricing';
import { dispatchFinerWorksOrder, type FinerWorksRecipient } from '@/lib/finerworks';
import { getSquareOrder, type SquareOrderRecipient } from '@/lib/square';

interface SquarePaymentUpdatedEvent {
  type?: string;
  data?: {
    object?: {
      payment?: {
        id?: string;
        status?: string;
        order_id?: string;
      };
    };
  };
}

/** Square signs with HMAC-SHA256 over (the exact notification URL configured
 *  in the dashboard + the raw request body), base64-encoded — per Square's
 *  webhook signature docs. The URL must match byte-for-byte what's entered
 *  in the Webhooks subscription, including scheme and path. */
function isValidSquareSignature(rawBody: string, signatureHeader: string, notificationUrl: string, signingKey: string): boolean {
  const hmac = createHmac('sha256', signingKey);
  hmac.update(notificationUrl + rawBody);
  const expected = hmac.digest('base64');

  const expectedBuf = Buffer.from(expected);
  const actualBuf = Buffer.from(signatureHeader);
  if (expectedBuf.length !== actualBuf.length) return false;
  return timingSafeEqual(expectedBuf, actualBuf);
}

function buildRecipient(recipient: SquareOrderRecipient | null, fallbackEmail: string | null): FinerWorksRecipient | null {
  if (!recipient?.addressLine1 || !recipient.city || !recipient.postalCode || !recipient.country) {
    return null;
  }
  const name = recipient.displayName?.trim() || '';
  const [firstName, ...rest] = name.split(/\s+/);

  return {
    firstName: firstName || name || 'Customer',
    lastName: rest.join(' ') || firstName || name || 'Customer',
    address1: recipient.addressLine1,
    address2: recipient.addressLine2,
    city: recipient.city,
    stateCode: recipient.state,
    zipPostalCode: recipient.postalCode,
    countryCode: recipient.country,
    phone: recipient.phone,
  };
}

export async function POST(request: NextRequest) {
  const signingKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
  const notificationUrl = process.env.SQUARE_WEBHOOK_NOTIFICATION_URL;
  if (!signingKey || !notificationUrl) {
    console.error('SQUARE_WEBHOOK_SIGNATURE_KEY or SQUARE_WEBHOOK_NOTIFICATION_URL is not configured.');
    return NextResponse.json({ error: 'Square webhook is not configured yet.' }, { status: 500 });
  }

  const signature = request.headers.get('x-square-hmacsha256-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing x-square-hmacsha256-signature header.' }, { status: 400 });
  }

  const rawBody = await request.text();

  if (!isValidSquareSignature(rawBody, signature, notificationUrl, signingKey)) {
    console.error('Square webhook signature verification failed.');
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  let event: SquarePaymentUpdatedEvent;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  if (event.type === 'payment.updated') {
    const payment = event.data?.object?.payment;

    if (payment?.status === 'COMPLETED' && payment.order_id) {
      const orderDetails = await getSquareOrder(payment.order_id);

      if (!orderDetails) {
        console.error(`FINERWORKS ORDER FAILED for Square order ${payment.order_id}: could not fetch order details.`);
        return NextResponse.json({ received: true });
      }

      const chunkCount = Number(orderDetails.metadata.finerworks_order_count ?? '0');
      const lineItems: FinerWorksLineItem[] = [];
      for (let i = 0; i < chunkCount; i++) {
        const chunk = orderDetails.metadata[`finerworks_order_${i}`];
        if (!chunk) continue;
        try {
          lineItems.push(...(JSON.parse(chunk) as FinerWorksLineItem[]));
        } catch (err) {
          console.error(`Failed to parse finerworks_order_${i} metadata chunk:`, err);
        }
      }

      try {
        const result = await dispatchFinerWorksOrder({
          orderReference: payment.order_id,
          customerEmail: orderDetails.recipient?.email ?? null,
          lineItems,
          recipient: buildRecipient(orderDetails.recipient, orderDetails.recipient?.email ?? null),
        });
        if (!result.ok) {
          console.error(`FINERWORKS ORDER FAILED for Square order ${payment.order_id}: ${result.error}`);
        }
      } catch (err) {
        console.error(`FINERWORKS ORDER THREW for Square order ${payment.order_id}:`, err);
      }
    }
  }

  // Always 200 — Square retries delivery on a non-2xx response, and a
  // FinerWorks failure is already logged loudly above for manual follow-up.
  return NextResponse.json({ received: true });
}
