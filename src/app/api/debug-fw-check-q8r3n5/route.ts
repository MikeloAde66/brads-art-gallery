// TEMPORARY diagnostic route — not linked from any UI, read-only, no secrets
// are ever returned in the response. Confirms whether FINERWORKS_APP_KEY /
// FINERWORKS_WEB_API_KEY are valid by calling FinerWorks' own
// GET v3/test_my_credentials endpoint. Delete this file after use.
//
// Note: FinerWorks' own docs require a GET request WITH a JSON body, which
// the standard fetch() API refuses to send (throws "Request with GET/HEAD
// method cannot have body"). Using Node's https module directly instead,
// since it allows this.
import { NextResponse } from 'next/server';
import https from 'node:https';

function callFinerWorks(hostname: string, path: string, appKey: string, webApiKey: string): Promise<{ status: number | undefined; body: string }> {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      credentials: {
        web_api_key: webApiKey,
        app_key: appKey,
      },
    });

    const req = https.request(
      {
        hostname,
        path,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
          web_api_key: webApiKey,
          app_key: appKey,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ status: res.statusCode, body: data }));
      }
    );

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

export async function GET() {
  const rawAppKey = process.env.FINERWORKS_APP_KEY;
  const rawWebApiKey = process.env.FINERWORKS_WEB_API_KEY;
  const configuredEndpoint = process.env.FINERWORKS_API_ENDPOINT;

  if (!rawAppKey || !rawWebApiKey) {
    return NextResponse.json({ error: 'Missing env vars', hasAppKey: !!rawAppKey, hasWebApiKey: !!rawWebApiKey });
  }

  // Guard against stray whitespace/newlines from a copy-paste, without ever
  // logging or returning the actual values.
  const appKey = rawAppKey.trim();
  const webApiKey = rawWebApiKey.trim();
  const whitespaceDetected = {
    appKeyHadWhitespace: appKey !== rawAppKey,
    webApiKeyHadWhitespace: webApiKey !== rawWebApiKey,
    appKeyLength: appKey.length,
    webApiKeyLength: webApiKey.length,
  };

  const hostsToTry = Array.from(
    new Set(
      [
        configuredEndpoint ? new URL(configuredEndpoint).hostname : null,
        'api.finerworks.com',
        'v2.api.finerworks.com',
      ].filter((h): h is string => !!h)
    )
  );

  const results: Record<string, unknown> = {};
  for (const host of hostsToTry) {
    try {
      const result = await callFinerWorks(host, '/v3/test_my_credentials', appKey, webApiKey);
      let parsed: unknown = result.body;
      try {
        parsed = JSON.parse(result.body);
      } catch {
        // leave as text
      }
      results[host] = { status: result.status, body: parsed };
    } catch (err) {
      results[host] = { error: String(err) };
    }
  }

  // Also test with the old, long-standing app key (same Web API Key) to
  // isolate whether the new key specifically is the problem, or whether
  // the Web API Key / account itself isn't authorizing either key.
  const rawOldAppKey = process.env.FINERWORKS_APP_KEY_TEST_OLD;
  let oldKeyResults: Record<string, unknown> | undefined;
  if (rawOldAppKey) {
    const oldAppKey = rawOldAppKey.trim();
    oldKeyResults = {};
    for (const host of hostsToTry) {
      try {
        const result = await callFinerWorks(host, '/v3/test_my_credentials', oldAppKey, webApiKey);
        let parsed: unknown = result.body;
        try {
          parsed = JSON.parse(result.body);
        } catch {
          // leave as text
        }
        oldKeyResults[host] = { status: result.status, body: parsed };
      } catch (err) {
        oldKeyResults[host] = { error: String(err) };
      }
    }
  }

  return NextResponse.json({
    configuredEndpointHost: configuredEndpoint ? new URL(configuredEndpoint).hostname : null,
    whitespaceDetected,
    newKeyResults: results,
    oldKeyResults: oldKeyResults ?? 'FINERWORKS_APP_KEY_TEST_OLD not set',
  });
}
