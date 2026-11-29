// TEMPORARY diagnostic route — not linked from any UI, read-only, no secrets
// are ever returned in the response. Confirms whether FINERWORKS_APP_KEY /
// FINERWORKS_WEB_API_KEY are valid by calling FinerWorks' own
// GET v3/test_my_credentials endpoint. Delete this file after use.
import { NextResponse } from 'next/server';

export async function GET() {
  const appKey = process.env.FINERWORKS_APP_KEY;
  const webApiKey = process.env.FINERWORKS_WEB_API_KEY;
  const endpoint = process.env.FINERWORKS_API_ENDPOINT || 'https://api.finerworks.com';

  if (!appKey || !webApiKey) {
    return NextResponse.json({ error: 'Missing env vars', hasAppKey: !!appKey, hasWebApiKey: !!webApiKey });
  }

  try {
    const res = await fetch(`${endpoint}/v3/test_my_credentials`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        web_api_key: webApiKey,
        app_key: appKey,
      },
      body: JSON.stringify({
        credentials: {
          web_api_key: webApiKey,
          app_key: appKey,
        },
      }),
    });

    const text = await res.text();
    let body: unknown = text;
    try {
      body = JSON.parse(text);
    } catch {
      // leave as text
    }

    return NextResponse.json({
      status: res.status,
      ok: res.ok,
      body,
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) });
  }
}
