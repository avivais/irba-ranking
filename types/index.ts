export type Player = string

export type Ranking = string[]

export interface DatabaseRanking {
  user_id: string
  ranking_json: string
  updated_at: string
}

export interface ApiMeResponse {
  uid: string
  hasRanking: boolean
}

export interface ApiMyRankingResponse {
  ranking: string[] | null
}

export interface ApiSubmitRankingRequest {
  ranking: string[]
}

export interface ApiSubmitRankingResponse {
  ok: boolean
  mode: 'created' | 'updated'
}

export interface LeaderboardEntry {
  rank: number
  player: string
  avgPosition: number
}

export interface ApiAdminSummaryResponse {
  totalRankings: number
  leaderboard: LeaderboardEntry[]
}
