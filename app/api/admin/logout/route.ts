import { NextResponse } from 'next/server'
import { clearAdminCookie } from '@/lib/cookies'

export async function POST() {
  try {
    await clearAdminCookie()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in /api/admin/logout:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
