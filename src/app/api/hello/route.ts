import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      message: 'Hello from finalTestAGite API!',
      timestamp: new Date().toISOString(),
      path: request.nextUrl.pathname,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    return NextResponse.json(
      {
        message: 'Data received successfully',
        data: body,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Invalid JSON payload',
        timestamp: new Date().toISOString(),
      },
      { status: 400 }
    );
  }
}