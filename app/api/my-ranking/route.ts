import { NextResponse } from 'next/server'
import { getUid } from '@/lib/cookies'
import { getRanking } from '@/lib/db'
import type { ApiMyRankingResponse } from '@/types'

export async function GET() {
  try {
    const uid = await getUid()

    if (!uid) {
      return NextResponse.json(
        { error: 'User not identified' },
        { status: 401 }
      )
    }

    const ranking = getRanking(uid)

    const response: ApiMyRankingResponse = {
      ranking,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/my-ranking:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
