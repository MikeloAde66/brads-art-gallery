import type { FinerWorksLineItem } from '@/lib/pricing';

export interface SquareCartLineItem {
  name: string;
  unitAmountCents: number;
  quantity: number;
}

// Square's hosted "Payment Links" API — the Square equivalent of a Stripe
// Checkout Session: one POST creates a hosted page, customer pays there,
// then Square redirects back. Same shape of integration as Stripe so the
// rest of the site (cart, success page, FinerWorks dispatch) doesn't need
// to know which processor was used.
const SQUARE_API_BASE = 'https://connect.squareup.com';
const SQUARE_API_VERSION = '2025-01-23';

// Square Order metadata values are capped at 255 chars — smaller than
// Stripe's 500, so FinerWorks line items get their own (smaller) chunk size
// when packed into order.metadata the same way checkout/route.ts chunks
// them into Stripe session metadata.
const SQUARE_METADATA_VALUE_LIMIT = 255;

export function chunkFinerWorksOrderForSquare(lineItems: FinerWorksLineItem[]): string[] {
  const chunks: string[] = [];
  let current: FinerWorksLineItem[] = [];

  for (const item of lineItems) {
    const candidate = [...current, item];
    if (JSON.stringify(candidate).length > SQUARE_METADATA_VALUE_LIMIT && current.length > 0) {
      chunks.push(JSON.stringify(current));
      current = [item];
    } else {
      current = candidate;
    }
  }
  if (current.length > 0) chunks.push(JSON.stringify(current));

  return chunks;
}

interface CreatePaymentLinkArgs {
  lineItems: SquareCartLineItem[];
  /** Carried through to the webhook so the order can be matched back to
   *  its FinerWorks line items / cart, the same way Stripe session
   *  metadata works. */
  orderMetadata: Record<string, string>;
  redirectUrl: string;
  idempotencyKey: string;
  /** Prints need a shipping address for FinerWorks; a donation doesn't.
   *  Defaults to true to preserve the existing checkout behavior. */
  askForShippingAddress?: boolean;
}

interface SquarePaymentLinkResponse {
  payment_link?: {
    id: string;
    url: string;
    order_id: string;
  };
  errors?: Array<{ category: string; code: string; detail?: string }>;
}

export interface SquareOrderRecipient {
  displayName: string | null;
  email: string | null;
  phone: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
}

export interface SquareOrderDetails {
  metadata: Record<string, string>;
  recipient: SquareOrderRecipient | null;
}

interface SquareOrderResponse {
  order?: {
    metadata?: Record<string, string>;
    fulfillments?: Array<{
      type?: string;
      shipment_details?: {
        recipient?: {
          display_name?: string;
          email_address?: string;
          phone_number?: string;
          address?: {
            address_line_1?: string;
            address_line_2?: string;
            locality?: string;
            administrative_district_level_1?: string;
            postal_code?: string;
            country?: string;
          };
        };
      };
    }>;
  };
}

/** Pulls the FinerWorks metadata chunks and shipping recipient back off a
 *  Square order — the payment.updated webhook event only carries the
 *  order_id, not the line items or shipping address, so this is a second
 *  call back to Square once a payment completes. */
export async function getSquareOrder(orderId: string): Promise<SquareOrderDetails | null> {
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  if (!accessToken) {
    console.error('[Square] SQUARE_ACCESS_TOKEN is not configured — cannot fetch order', orderId);
    return null;
  }

  try {
    const response = await fetch(`${SQUARE_API_BASE}/v2/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Square-Version': SQUARE_API_VERSION,
      },
    });
    const data = (await response.json()) as SquareOrderResponse;
    if (!response.ok || !data.order) {
      console.error(`[Square] Failed to fetch order ${orderId}:`, JSON.stringify(data));
      return null;
    }

    const shipment = data.order.fulfillments?.find((f) => f.type === 'SHIPMENT')?.shipment_details;
    const recipient = shipment?.recipient;

    return {
      metadata: data.order.metadata ?? {},
      recipient: recipient
        ? {
            displayName: recipient.display_name ?? null,
            email: recipient.email_address ?? null,
            phone: recipient.phone_number ?? null,
            addressLine1: recipient.address?.address_line_1 ?? null,
            addressLine2: recipient.address?.address_line_2 ?? null,
            city: recipient.address?.locality ?? null,
            state: recipient.address?.administrative_district_level_1 ?? null,
            postalCode: recipient.address?.postal_code ?? null,
            country: recipient.address?.country ?? null,
          }
        : null,
    };
  } catch (err) {
    console.error(`[Square] Fetching order ${orderId} threw:`, err);
    return null;
  }
}

export async function createSquarePaymentLink(
  args: CreatePaymentLinkArgs
): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;

  if (!accessToken || !locationId) {
    console.error('[Square] SQUARE_ACCESS_TOKEN or SQUARE_LOCATION_ID is not configured.');
    return { ok: false, error: 'Square is not configured yet.' };
  }

  const body = {
    idempotency_key: args.idempotencyKey,
    order: {
      location_id: locationId,
      line_items: args.lineItems.map((item) => ({
        name: item.name,
        quantity: String(item.quantity),
        base_price_money: {
          amount: item.unitAmountCents,
          currency: 'USD',
        },
      })),
      metadata: args.orderMetadata,
    },
    checkout_options: {
      redirect_url: args.redirectUrl,
      ask_for_shipping_address: args.askForShippingAddress ?? true,
    },
  };

  try {
    const response = await fetch(`${SQUARE_API_BASE}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
        'Square-Version': SQUARE_API_VERSION,
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json()) as SquarePaymentLinkResponse;

    if (!response.ok || !data.payment_link?.url) {
      const message = data.errors?.[0]?.detail || `Square returned HTTP ${response.status}.`;
      console.error('[Square] Payment link creation failed:', message, JSON.stringify(data));
      return { ok: false, error: message };
    }

    return { ok: true, url: data.payment_link.url };
  } catch (err) {
    console.error('[Square] Payment link creation threw:', err);
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error calling Square.' };
  }
}
