import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'Google OAuth should be initiated with Supabase Auth signInWithOAuth.' });
}
