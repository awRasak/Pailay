import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const amount = Number(formData.get('amount') || 0);
  const provider = String(formData.get('provider') || 'paystack');

  if (amount < 1000) {
    return NextResponse.json({ success: false, message: 'Minimum withdrawal amount is ₦1000.' }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    status: 'pending_admin_approval',
    payoutProvider: provider,
    message: 'Withdrawal created and sent for admin review.'
  });
}
