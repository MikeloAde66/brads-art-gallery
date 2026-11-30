import { NextRequest, NextResponse } from 'next/server';
import { ROOM_BACKGROUNDS, buildCloudinaryDeliveryUrl } from '@/data/rooms';

/**
 * Kicks off a real AI compositing job (Segmind's "Wall Art Mock Up" workflow)
 * that places the artwork onto the room photo with correct perspective,
 * lighting, and shadow — not the old flat Cloudinary overlay, which Brad
 * flagged as looking "totally AI generated" (a frontal paste with a white
 * border and a drop-shadow filter, vs. a real re-render of the scene).
 *
 * This route only *starts* the job and hands back Segmind's poll_url — it
 * does not wait around for the render, which can take 15–30+ seconds and
 * would risk the serverless function timing out. The client polls
 * /api/rooms/poll (a separate, fast route) until the render is done.
 */
const SEGMIND_ENDPOINT =
  'https://api.segmind.com/workflows/669789f6aed3d1e2a193d0ac-v4';

export async function POST(request: NextRequest) {
  const segmindApiKey = process.env.SEGMIND_API_KEY;
  if (!segmindApiKey) {
    console.error('SEGMIND_API_KEY is not configured.');
    return NextResponse.json(
      { error: 'Rooms preview is not configured yet.' },
      { status: 500 }
    );
  }

  let body: { roomId?: string; artworkCloudinaryId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const room = ROOM_BACKGROUNDS.find((r) => r.id === body.roomId);
  if (!room) {
    return NextResponse.json({ error: 'Unknown room.' }, { status: 400 });
  }
  if (!body.artworkCloudinaryId) {
    return NextResponse.json({ error: 'Missing artwork.' }, { status: 400 });
  }

  const wallImage = buildCloudinaryDeliveryUrl(room.cloudinaryPublicId);
  const artImage = buildCloudinaryDeliveryUrl(body.artworkCloudinaryId);

  const segmindResponse = await fetch(SEGMIND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${segmindApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ wall_image: wallImage, art_image: artImage }),
  });

  if (!segmindResponse.ok) {
    const detail = await segmindResponse.text().catch(() => '');
    console.error('Segmind job start failed:', segmindResponse.status, detail);
    return NextResponse.json(
      { error: 'Could not start the room preview render.' },
      { status: 502 }
    );
  }

  const data = await segmindResponse.json();
  if (!data.poll_url) {
    console.error('Segmind response had no poll_url:', data);
    return NextResponse.json(
      { error: 'Could not start the room preview render.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ pollUrl: data.poll_url as string });
}
