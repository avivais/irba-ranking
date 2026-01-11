import { NextResponse } from 'next/server'
import { setAdminCookie } from '@/lib/cookies'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { password } = body

    const adminPassword = process.env.ADMIN_PASSWORD

    if (!adminPassword) {
      console.error('ADMIN_PASSWORD environment variable is not set')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    if (password === adminPassword) {
      await setAdminCookie()
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: 'סיסמה שגויה' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Error in /api/admin/login:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
