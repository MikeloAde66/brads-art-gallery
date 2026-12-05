import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import type { FinerWorksLineItem } from '@/lib/pricing';
import { dispatchFinerWorksOrder, type FinerWorksRecipient } from '@/lib/finerworks';

/** Builds the FinerWorks recipient from whatever Stripe Checkout collected.
 *  Returns null if the shipping name/address isn't there (e.g. an older
 *  session created before shipping collection was turned on) rather than
 *  submitting a half-filled address to FinerWorks. */
function buildRecipient(session: Stripe.Checkout.Session): FinerWorksRecipient | null {
  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  if (!shipping?.name || !address?.line1 || !address.city || !address.postal_code || !address.country) {
    return null;
  }

  const [firstName, ...rest] = shipping.name.trim().split(/\s+/);
  return {
    firstName: firstName || shipping.name,
    lastName: rest.join(' ') || firstName || shipping.name,
    address1: address.line1,
    address2: address.line2 ?? null,
    city: address.city,
    stateCode: address.state ?? null,
    zipPostalCode: address.postal_code,
    countryCode: address.country,
    phone: session.customer_details?.phone ?? null,
  };
}

export async function POST(request: NextRequest) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripeSecretKey || !webhookSecret) {
    console.error('STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET is not configured.');
    return NextResponse.json({ error: 'Webhook is not configured yet.' }, { status: 500 });
  }
  const stripe = new Stripe(stripeSecretKey);

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header.' }, { status: 400 });
  }

  // Signature verification needs the exact raw bytes Stripe signed — never
  // parse this as JSON first.
  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    // Original Works have no FinerWorks fulfillment and no database to flip
    // `sold` automatically — surface it loudly in logs so Brad can arrange
    // shipping/handoff by hand and update src/data/originalWorks.ts himself.
    if (session.metadata?.original_work_id) {
      console.log(
        `ORIGINAL WORK SOLD: "${session.metadata.original_work_title}" ` +
          `(${session.metadata.original_work_id}) — Stripe session ${session.id}, ` +
          `buyer email: ${session.customer_details?.email ?? 'none on file'}. ` +
          `Mark it sold in src/data/originalWorks.ts and redeploy.`
      );
      return NextResponse.json({ received: true });
    }

    const chunkCount = Number(session.metadata?.finerworks_order_count ?? '0');
    const lineItems: FinerWorksLineItem[] = [];

    for (let i = 0; i < chunkCount; i++) {
      const chunk = session.metadata?.[`finerworks_order_${i}`];
      if (!chunk) continue;
      try {
        lineItems.push(...(JSON.parse(chunk) as FinerWorksLineItem[]));
      } catch (err) {
        console.error(`Failed to parse finerworks_order_${i} metadata chunk:`, err);
      }
    }

    try {
      const result = await dispatchFinerWorksOrder({
        stripeSessionId: session.id,
        customerEmail: session.customer_details?.email ?? null,
        lineItems,
        recipient: buildRecipient(session),
      });
      if (!result.ok) {
        // Surface it loudly — this is a real paid order that did NOT reach
        // FinerWorks, so it needs a human to submit it by hand or retry.
        console.error(`FINERWORKS ORDER FAILED for Stripe session ${session.id}: ${result.error}`);
      }
    } catch (err) {
      console.error(`FINERWORKS ORDER THREW for Stripe session ${session.id}:`, err);
    }
  }

  // Always 200 — Stripe retries delivery on a non-2xx response, and a
  // FinerWorks failure is already logged loudly above for manual follow-up
  // rather than left to a blind Stripe retry (which could double-submit the
  // order once credentials/address issues are fixed).
  return NextResponse.json({ received: true });
}
