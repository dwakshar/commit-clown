import { NextResponse } from 'next/server'

const HUMORA_SITEKEY =
  process.env.HUMORA_SITEKEY ??
  process.env.NEXT_PUBLIC_HUMORA_SITEKEY ??
  'sk_live_sfnmo27d'

export async function POST(request: Request) {
  let body: { token?: string }

  try {
    body = (await request.json()) as { token?: string }
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!body.token) {
    return NextResponse.json({ error: 'Missing verification token' }, { status: 400 })
  }

  try {
    const response = await fetch('https://api.humora.io/api/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: body.token,
        sitekey: HUMORA_SITEKEY,
      }),
    })

    const result = (await response.json()) as {
      success?: boolean
      error?: string
    }

    if (!response.ok || !result.success) {
      return NextResponse.json(
        { error: result.error ?? 'Human verification failed' },
        { status: 403 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Unable to verify humanity right now. Please try again.' },
      { status: 502 }
    )
  }
}
