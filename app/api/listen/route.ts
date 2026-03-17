import { NextRequest, NextResponse } from 'next/server';

const recentListens = new Map<string, number>();

export async function POST(req: NextRequest) {
  const { songId, playTime, completion, listenerId = 'demo-listener', deviceId = 'web-demo' } = await req.json();
  const ip = req.headers.get('x-forwarded-for') || '0.0.0.0';

  if (!songId || playTime < 30) {
    return NextResponse.json({ valid: false, reason: 'Minimum 30 seconds required.' }, { status: 400 });
  }

  const key = `${listenerId}:${songId}`;
  const lastAt = recentListens.get(key);
  const now = Date.now();
  const twentyFourHours = 24 * 60 * 60 * 1000;

  if (lastAt && now - lastAt < twentyFourHours) {
    return NextResponse.json({ valid: false, reason: 'Repeated listen blocked within 24 hours.' }, { status: 429 });
  }

  recentListens.set(key, now);

  const budgetPool = 10000;
  const platformFee = budgetPool * 0.25;
  const distributablePool = budgetPool - platformFee;
  const rewardPerValidListen = Math.max(10, Math.round(distributablePool / 400));

  return NextResponse.json({
    valid: true,
    songId,
    playTime,
    completion,
    reward: rewardPerValidListen,
    feeModel: { platformFee, distributablePool },
    antiFraud: { ip, deviceId }
  });
}
