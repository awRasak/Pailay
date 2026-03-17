import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const title = String(formData.get('title') || 'Untitled');
  const budget = Number(formData.get('budget') || 0);
  const audioUrl = String(formData.get('audioUrl') || '');
  const coverUrl = String(formData.get('coverUrl') || '');

  if (!audioUrl || !coverUrl || budget <= 0) {
    return NextResponse.json({ success: false, message: 'Missing required song fields.' }, { status: 400 });
  }

  const platformFee = budget * 0.25;
  const remainingPool = budget - platformFee;

  return NextResponse.json({
    success: true,
    song: { title, audioUrl, coverUrl, budget, platformFee, remainingPool }
  });
}
