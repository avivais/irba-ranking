import { NextResponse } from 'next/server'
import { getOrCreateUid } from '@/lib/cookies'
import { getRanking, upsertRanking } from '@/lib/db'
import { validateRanking } from '@/lib/validation'
import type { ApiSubmitRankingRequest, ApiSubmitRankingResponse } from '@/types'

export async function POST(request: Request) {
  try {
    const body: ApiSubmitRankingRequest = await request.json()

    if (!body.ranking || !Array.isArray(body.ranking)) {
      return NextResponse.json(
        { error: 'Invalid request: ranking must be an array' },
        { status: 400 }
      )
    }

    const validation = validateRanking(body.ranking)
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error || 'Invalid ranking' },
        { status: 400 }
      )
    }

    const uid = await getOrCreateUid()
    const existingRanking = getRanking(uid)
    const isUpdate = existingRanking !== null

    upsertRanking(uid, body.ranking)

    const response: ApiSubmitRankingResponse = {
      ok: true,
      mode: isUpdate ? 'updated' : 'created',
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/submit-ranking:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
