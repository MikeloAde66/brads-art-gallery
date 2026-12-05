import type { FinerWorksLineItem } from '@/lib/pricing';

export interface FinerWorksRecipient {
  firstName: string;
  lastName: string;
  address1: string;
  address2: string | null;
  city: string;
  stateCode: string | null;
  zipPostalCode: string;
  countryCode: string;
  phone: string | null;
}

export interface FinerWorksOrder {
  stripeSessionId: string;
  customerEmail: string | null;
  lineItems: FinerWorksLineItem[];
  recipient: FinerWorksRecipient | null;
}

// Real FinerWorks v3 "Submit Orders V2" endpoint — confirmed 12/4 from
// https://v2.api.finerworks.com/Help/Api/POST-v3-submit_orders_v2. Overridable
// via env var in case FinerWorks ever moves it.
const DEFAULT_ENDPOINT = 'https://v2.api.finerworks.com/v3/submit_orders_v2';

// "SD" = UPS Ground, per FinerWorks' shipping_code table (EC/SD/FS). Brad
// hasn't set up a shipping-method picker at checkout, so every order ships
// Ground until that's built.
const DEFAULT_SHIPPING_CODE = 'SD';

interface FinerWorksApiResponse {
  status?: {
    success?: boolean;
    status_code?: number;
    message?: string;
    reference_id?: string;
  };
  orders?: Array<{
    order_po?: string;
    order_id?: number;
    order_confirmation_id?: number;
    order_status?: string | null;
  }>;
}

export async function dispatchFinerWorksOrder(
  order: FinerWorksOrder
): Promise<{ ok: true; orderConfirmationId?: number } | { ok: false; error: string }> {
  const webApiKey = process.env.FINERWORKS_WEB_API_KEY;
  const appKey = process.env.FINERWORKS_APP_KEY;
  const endpoint = process.env.FINERWORKS_API_ENDPOINT || DEFAULT_ENDPOINT;

  if (!webApiKey || !appKey) {
    console.error(
      '[FinerWorks] FINERWORKS_WEB_API_KEY or FINERWORKS_APP_KEY is not configured — order NOT submitted:',
      order.stripeSessionId
    );
    return { ok: false, error: 'FinerWorks API credentials not configured.' };
  }

  if (!order.recipient) {
    console.error(
      '[FinerWorks] No shipping address on Stripe session — order NOT submitted:',
      order.stripeSessionId
    );
    return { ok: false, error: 'No shipping address on this order.' };
  }

  // Frame SKUs in printOptions.ts are still TBD placeholders (not real
  // FinerWorks catalog codes) — submitting one would either error out or
  // silently print the wrong product. Strip them out here and log loudly so
  // Brad knows to fulfill the frame upgrade by hand until real frame SKUs
  // are in. The artwork print itself (real SKU) still goes through.
  const realLineItems = order.lineItems.filter((item) => !item.frameSku || !item.frameSku.startsWith('TBD'));
  const skippedFrames = order.lineItems.filter((item) => item.frameSku && item.frameSku.startsWith('TBD'));
  if (skippedFrames.length > 0) {
    console.warn(
      `[FinerWorks] Order ${order.stripeSessionId} includes ${skippedFrames.length} framed item(s) with placeholder ` +
        `frame SKUs (no real FinerWorks frame catalog code yet) — frame NOT submitted to FinerWorks. ` +
        `Customer paid for framing; fulfill the frame by hand: ${JSON.stringify(skippedFrames)}`
    );
  }

  if (realLineItems.length === 0) {
    console.error('[FinerWorks] No orderable line items left after filtering — order NOT submitted:', order.stripeSessionId);
    return { ok: false, error: 'No orderable line items.' };
  }

  const body = {
    orders: [
      {
        order_po: order.stripeSessionId,
        order_key: null,
        recipient: {
          first_name: order.recipient.firstName,
          last_name: order.recipient.lastName,
          address_1: order.recipient.address1,
          address_2: order.recipient.address2,
          address_3: null,
          city: order.recipient.city,
          state_code: order.recipient.stateCode,
          province: null,
          zip_postal_code: order.recipient.zipPostalCode,
          country_code: order.recipient.countryCode,
          phone: order.recipient.phone,
          email: order.customerEmail,
          address_order_po: order.stripeSessionId,
        },
        order_items: realLineItems.map((item) => ({
          product_order_po: order.stripeSessionId,
          product_qty: item.quantity,
          product_sku: item.printSku,
          product_title: item.title,
        })),
        shipping_code: DEFAULT_SHIPPING_CODE,
        custom_data_1: order.stripeSessionId,
      },
    ],
    validate_only: false,
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        web_api_key: webApiKey,
        app_key: appKey,
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json()) as FinerWorksApiResponse;

    if (!response.ok || !data.status?.success) {
      console.error(
        `[FinerWorks] Order ${order.stripeSessionId} rejected (HTTP ${response.status}):`,
        data.status?.message || JSON.stringify(data)
      );
      return { ok: false, error: data.status?.message || `FinerWorks returned HTTP ${response.status}.` };
    }

    const confirmation = data.orders?.[0]?.order_confirmation_id;
    console.log(
      `[FinerWorks] Order ${order.stripeSessionId} submitted — confirmation id ${confirmation ?? 'unknown'}.`
    );
    return { ok: true, orderConfirmationId: confirmation };
  } catch (err) {
    console.error(`[FinerWorks] Order ${order.stripeSessionId} failed to submit:`, err);
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error calling FinerWorks.' };
  }
}
