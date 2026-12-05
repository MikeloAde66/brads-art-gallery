import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getSizePreset } from '@/data/printOptions';
import {
  buildFinerWorksLineItem,
  priceConfiguration,
  resolveConfiguration,
  type FinerWorksLineItem,
  type PrintConfiguration,
} from '@/lib/pricing';
import { createSquarePaymentLink, chunkFinerWorksOrderForSquare, type SquareCartLineItem } from '@/lib/square';

interface CheckoutRequestItem {
  configuration?: PrintConfiguration;
  quantity: number;
}

// Stripe caps each metadata value at 500 characters. A single unbounded JSON
// blob of every line item risks exceeding that once carts include frame/mat
// selections, so line items are packed into as few chunks as fit and spread
// across finerworks_order_0, finerworks_order_1, … instead.
const METADATA_VALUE_LIMIT = 500;

function chunkFinerWorksOrder(lineItems: FinerWorksLineItem[]): string[] {
  const chunks: string[] = [];
  let current: FinerWorksLineItem[] = [];

  for (const item of lineItems) {
    const candidate = [...current, item];
    if (JSON.stringify(candidate).length > METADATA_VALUE_LIMIT && current.length > 0) {
      chunks.push(JSON.stringify(current));
      current = [item];
    } else {
      current = candidate;
    }
  }
  if (current.length > 0) chunks.push(JSON.stringify(current));

  return chunks;
}

interface ResolvedCartItem {
  title: string;
  unitAmountCents: number;
  quantity: number;
  image: string;
  finerworksSku: string;
  finerworksLineItem: FinerWorksLineItem;
}

/** Resolves every requested cart line against the real server-side
 *  catalogs (price/SKU/title never trusted from the client) — shared by
 *  both payment providers so a client can't request a non-existent
 *  combination or an arbitrary price through either path. Returns an
 *  error string if any item is invalid. */
function resolveCartItems(
  requestedItems: CheckoutRequestItem[]
): { ok: true; items: ResolvedCartItem[] } | { ok: false; error: string } {
  const items: ResolvedCartItem[] = [];

  for (const requested of requestedItems) {
    const quantity = Math.floor(Number(requested.quantity));
    const configuration = requested.configuration;

    const resolved = configuration ? resolveConfiguration(configuration) : null;
    const breakdown = configuration ? priceConfiguration(configuration) : null;

    if (!configuration || !resolved || !breakdown || !Number.isFinite(quantity) || quantity < 1) {
      return { ok: false, error: `Invalid cart item: ${configuration?.artworkId ?? 'unknown'}.` };
    }

    const sizeLabel = getSizePreset(resolved.variant.sizeId)?.label ?? resolved.variant.sizeId;
    const mediumLabel =
      resolved.variant.medium === 'canvas' ? 'Canvas' : resolved.variant.medium === 'paper' ? 'Fine Art Paper' : resolved.variant.medium;
    const frameLabel = resolved.frame.id !== 'none' ? ` · ${resolved.frame.label}` : '';
    const matLabel = resolved.mat.id !== 'none' ? ` · ${resolved.mat.label}` : '';

    const finerworksLineItem = buildFinerWorksLineItem(configuration, quantity);
    if (!finerworksLineItem) {
      return { ok: false, error: `Invalid cart item: ${configuration.artworkId}.` };
    }

    items.push({
      title: `${resolved.artwork.title} — ${sizeLabel} ${mediumLabel}${frameLabel}${matLabel}`,
      unitAmountCents: Math.round(breakdown.total * 100),
      quantity,
      image: resolved.artwork.image,
      finerworksSku: resolved.variant.sku,
      finerworksLineItem,
    });
  }

  return { ok: true, items };
}

async function checkoutWithStripe(items: ResolvedCartItem[], origin: string) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    console.error('STRIPE_SECRET_KEY is not configured.');
    return NextResponse.json({ error: 'Card checkout is not configured yet.' }, { status: 500 });
  }
  const stripe = new Stripe(stripeSecretKey);

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.title,
        images: [item.image],
        metadata: { finerworks_sku: item.finerworksSku },
      },
      unit_amount: item.unitAmountCents,
    },
    quantity: item.quantity,
  }));

  const chunks = chunkFinerWorksOrder(items.map((item) => item.finerworksLineItem));
  const metadata: Record<string, string> = {
    finerworks_order_count: String(chunks.length),
  };
  chunks.forEach((chunk, i) => {
    metadata[`finerworks_order_${i}`] = chunk;
  });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?checkout=cancelled`,
      metadata,
      // Needed to actually fulfill prints: FinerWorks requires a shipping
      // name/address/phone on every order. US only for now — Brad hasn't
      // asked for international shipping and FinerWorks shipping codes
      // (EC/SD/FS) are domestic.
      shipping_address_collection: { allowed_countries: ['US'] },
      phone_number_collection: { enabled: true },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Stripe checkout session creation failed:', err);
    return NextResponse.json({ error: 'Failed to create checkout session.' }, { status: 500 });
  }
}

async function checkoutWithSquare(items: ResolvedCartItem[], origin: string) {
  const squareLineItems: SquareCartLineItem[] = items.map((item) => ({
    name: item.title,
    unitAmountCents: item.unitAmountCents,
    quantity: item.quantity,
  }));

  const chunks = chunkFinerWorksOrderForSquare(items.map((item) => item.finerworksLineItem));
  const orderMetadata: Record<string, string> = {
    finerworks_order_count: String(chunks.length),
  };
  chunks.forEach((chunk, i) => {
    orderMetadata[`finerworks_order_${i}`] = chunk;
  });

  const result = await createSquarePaymentLink({
    lineItems: squareLineItems,
    orderMetadata,
    redirectUrl: `${origin}/success?provider=square`,
    idempotencyKey: randomUUID(),
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }
  return NextResponse.json({ url: result.url });
}

export async function POST(request: NextRequest) {
  let body: { items?: CheckoutRequestItem[]; provider?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const requestedItems = body.items;
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 });
  }

  // Resolve every line item's real price/SKU/title server-side against the
  // known artwork/print-option catalogs rather than trusting whatever the
  // client sends — a client could otherwise submit an arbitrary price, or a
  // frame/mat/size combination that isn't actually orderable.
  const resolved = resolveCartItems(requestedItems);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: 400 });
  }

  const origin = request.nextUrl.origin;

  if (body.provider === 'square') {
    return checkoutWithSquare(resolved.items, origin);
  }
  return checkoutWithStripe(resolved.items, origin);
}
