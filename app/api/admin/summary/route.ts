import { NextResponse } from 'next/server'
import { checkAdminCookie } from '@/lib/cookies'
import { getAllRankings, getRankingCount } from '@/lib/db'
import { ALL_PLAYERS } from '@/lib/constants'
import type { ApiAdminSummaryResponse, LeaderboardEntry } from '@/types'

export async function GET() {
  try {
    const isAdmin = await checkAdminCookie()

    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const allRankings = getAllRankings()
    const totalRankings = getRankingCount()

    // Calculate leaderboard
    const playerScores: Record<string, number[]> = {}

    // Initialize all players with empty arrays
    for (const player of ALL_PLAYERS) {
      playerScores[player] = []
    }

    // Collect position scores for each player
    for (const rankingRecord of allRankings) {
      try {
        const ranking: string[] = JSON.parse(rankingRecord.ranking_json)
        ranking.forEach((player, index) => {
          const position = index + 1 // 1-based position
          if (playerScores[player]) {
            playerScores[player].push(position)
          }
        })
      } catch (error) {
        console.error('Error parsing ranking JSON:', error)
      }
    }

    // Calculate average positions
    const leaderboard: LeaderboardEntry[] = []
    for (const player of ALL_PLAYERS) {
      const scores = playerScores[player]
      if (scores.length === 0) continue

      const avgPosition =
        scores.reduce((sum, score) => sum + score, 0) / scores.length

      leaderboard.push({
        player,
        avgPosition: Math.round(avgPosition * 100) / 100, // Round to 2 decimal places
        rank: 0, // Will be set after sorting
      })
    }

    // Sort by average position (lower is better)
    leaderboard.sort((a, b) => a.avgPosition - b.avgPosition)

    // Assign ranks
    leaderboard.forEach((entry, index) => {
      entry.rank = index + 1
    })

    const response: ApiAdminSummaryResponse = {
      totalRankings,
      leaderboard,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error in /api/admin/summary:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
