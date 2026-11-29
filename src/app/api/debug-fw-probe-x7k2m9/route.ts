import { NextResponse } from 'next/server';

// TEMPORARY, diagnostic-only route — not linked from anywhere in the app,
// read-only (never calls submit_orders), and deleted right after use.
// Purpose: confirm whether FinerWorks' get_product_details endpoint accepts
// a raw "Product Code" (for a size that has no saved Virtual Inventory SKU)
// in the same product_sku field that normally takes a Virtual Inventory SKU.
export async function GET() {
  const endpoint = process.env.FINERWORKS_API_ENDPOINT;
  const webApiKey = process.env.FINERWORKS_WEB_API_KEY;
  const appKey = process.env.FINERWORKS_APP_KEY;

  if (!endpoint || !webApiKey || !appKey) {
    return NextResponse.json({ error: 'Missing FinerWorks env vars' }, { status: 500 });
  }

  const base = endpoint.replace(/\/+$/, '');

  async function call(path: string, body: unknown) {
    const res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        web_api_key: webApiKey!,
        app_key: appKey!,
      },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let parsed: unknown = text;
    try {
      parsed = JSON.parse(text);
    } catch {
      // leave as raw text
    }
    return { status: res.status, body: parsed };
  }

  // Test 1: a real, known Virtual Inventory SKU (sanity check creds + shape,
  // and — hopefully — surface the item's own underlying "product_code" in
  // the response, which is a real example we can learn the format from
  // instead of guessing at FinerWorks' code syntax blind).
  const knownSkuTest = await call('/v3/get_product_details', [
    { product_order_po: null, product_qty: 1, product_sku: 'AP76672P706580' },
  ]);

  const listPrintablesTest = await call('/v3/list_printables', { ids: [] });

  return NextResponse.json({ knownSkuTest, listPrintablesTest });
}
