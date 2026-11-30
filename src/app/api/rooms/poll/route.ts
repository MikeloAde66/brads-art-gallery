import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxies a single check against a Segmind poll_url so the API key never
 * reaches the browser. Each call is fast (just forwards one GET) — the
 * client is the one that waits and re-polls every few seconds, which keeps
 * this route well within any serverless function timeout.
 */
export async function GET(request: NextRequest) {
  const segmindApiKey = process.env.SEGMIND_API_KEY;
  if (!segmindApiKey) {
    return NextResponse.json(
      { error: 'Rooms preview is not configured yet.' },
      { status: 500 }
    );
  }

  const pollUrl = request.nextUrl.searchParams.get('url');
  if (!pollUrl || !pollUrl.startsWith('https://api.segmind.com/')) {
    return NextResponse.json({ error: 'Invalid poll url.' }, { status: 400 });
  }

  const pollResponse = await fetch(pollUrl, {
    headers: { Authorization: `Bearer ${segmindApiKey}` },
  });

  if (!pollResponse.ok) {
    const detail = await pollResponse.text().catch(() => '');
    console.error('Segmind poll failed:', pollResponse.status, detail);
    return NextResponse.json({ error: 'Render check failed.' }, { status: 502 });
  }

  const data = await pollResponse.json();
  const status = data.status as string | undefined;

  if (status === 'FAILED') {
    console.error('Segmind render failed:', data);
    return NextResponse.json({ status: 'FAILED' });
  }

  if (status !== 'COMPLETED') {
    return NextResponse.json({ status: status ?? 'PENDING' });
  }

  // `output` comes back as a JSON string per Segmind's docs; parse it to
  // pull out the rendered image URL.
  let imageUrl: string | undefined;
  try {
    const output = typeof data.output === 'string' ? JSON.parse(data.output) : data.output;
    imageUrl =
      output?.image_url ?? output?.url ?? (Array.isArray(output) ? output[0] : undefined);
  } catch (err) {
    console.error('Could not parse Segmind output:', data.output, err);
  }

  if (!imageUrl) {
    console.error('Segmind completed but no image URL found:', data);
    return NextResponse.json({ status: 'FAILED' });
  }

  return NextResponse.json({ status: 'COMPLETED', imageUrl });
}
