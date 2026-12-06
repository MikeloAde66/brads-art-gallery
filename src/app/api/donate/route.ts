import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createSquarePaymentLink } from '@/lib/square';

// Donations have no FinerWorks fulfillment and no shipping — just a single
// line item for whatever amount the donor picks. Bounded well below what a
// typo ($500000 instead of $50) could otherwise charge.
const MIN_DONATION_CENTS = 100; // $1
const MAX_DONATION_CENTS = 10_000 * 100; // $10,000

export async function POST(request: NextRequest) {
  let body: { amountCents?: number; provider?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const amountCents = Math.round(Number(body.amountCents));
  if (!Number.isFinite(amountCents) || amountCents < MIN_DONATION_CENTS || amountCents > MAX_DONATION_CENTS) {
    return NextResponse.json({ error: 'Enter an amount between $1 and $10,000.' }, { status: 400 });
  }

  const origin = request.nextUrl.origin;
  const title = "Donation to Brad's Art Gallery";

  if (body.provider === 'square') {
    const result = await createSquarePaymentLink({
      lineItems: [{ name: title, unitAmountCents: amountCents, quantity: 1 }],
      orderMetadata: { donation: 'true' },
      redirectUrl: `${origin}/success?type=donation&provider=square`,
      idempotencyKey: randomUUID(),
      askForShippingAddress: false,
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
    return NextResponse.json({ url: result.url });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    console.error('STRIPE_SECRET_KEY is not configured.');
    return NextResponse.json({ error: 'Donations are not configured yet.' }, { status: 500 });
  }
  const stripe = new Stripe(stripeSecretKey);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: amountCents,
            product_data: { name: title },
          },
        },
      ],
      metadata: { donation: 'true' },
      success_url: `${origin}/success?type=donation`,
      cancel_url: `${origin}/donate`,
    });

    if (!session.url) {
      return NextResponse.json({ error: 'Could not start checkout.' }, { status: 500 });
    }
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Stripe donation session creation failed:', err);
    return NextResponse.json({ error: 'Failed to create checkout session.' }, { status: 500 });
  }
}
