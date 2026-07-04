import { NextRequest, NextResponse } from 'next/server'

// In-memory store (replace with a database integration later)
// Key: email, Value: { email, createdAt }
const waitlist = new Map<string, { email: string; createdAt: string }>()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // Validation
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Email is required.' },
        { status: 400 }
      )
    }

    const trimmed = email.trim().toLowerCase()

    if (!EMAIL_REGEX.test(trimmed)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address format.' },
        { status: 400 }
      )
    }

    if (waitlist.has(trimmed)) {
      return NextResponse.json(
        { success: true, message: "You're already on the list! We'll be in touch soon." },
        { status: 200 }
      )
    }

    const entry = { email: trimmed, createdAt: new Date().toISOString() }
    waitlist.set(trimmed, entry)

    // Log for now — replace with DB write when ready
    console.log('[Coinspace Waitlist] New signup:', entry)

    return NextResponse.json(
      {
        success: true,
        message: "You're on the list! We'll email you when we launch.",
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('[Coinspace Waitlist] Error:', error)
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Admin endpoint: return count (hide full list in production)
  return NextResponse.json(
    {
      count: waitlist.size,
      message: 'Coinspace waitlist is live.',
    },
    { status: 200 }
  )
}
