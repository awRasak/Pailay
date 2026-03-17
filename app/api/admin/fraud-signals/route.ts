import { NextResponse } from 'next/server';
import { fraudSignals } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({ signals: fraudSignals });
}
