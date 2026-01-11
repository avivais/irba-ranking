import { NextResponse } from 'next/server'
import { getOrCreateUid } from '@/lib/cookies'
import { getRanking } from '@/lib/db'
import type { ApiMeResponse } from '@/types'

export async function GET() {
  try {
    const uid = await getOrCreateUid()
    const existingRanking = getRanking(uid)

    const response: ApiMeResponse = {
      uid,
      hasRanking: existingRanking !== null,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/me:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
