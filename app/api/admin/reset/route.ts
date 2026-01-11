import { NextResponse } from 'next/server'
import { checkAdminCookie } from '@/lib/cookies'
import { deleteAllRankings } from '@/lib/db'

export async function POST() {
  try {
    const isAdmin = await checkAdminCookie()

    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    deleteAllRankings()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in /api/admin/reset:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
