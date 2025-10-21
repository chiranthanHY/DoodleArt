import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const token = request.cookies.get('__uIt')?.value;

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const WS_URL = process.env.NEXT_PUBLIC_WS_URL;
  if (!WS_URL) {
    return NextResponse.json({ error: 'WebSocket URL not configured' }, { status: 500 });
  }

  const wsUrl = `${WS_URL}?token=${token}`;
  return NextResponse.json({ wsUrl });
}
