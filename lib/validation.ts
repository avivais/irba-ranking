import { ALL_PLAYERS } from './constants'

export interface ValidationResult {
  valid: boolean
  error?: string
}

export function validateRanking(ranking: string[]): ValidationResult {
  // Check if ranking is an array
  if (!Array.isArray(ranking)) {
    return { valid: false, error: 'Ranking must be an array' }
  }

  // Check if all players are included
  if (ranking.length !== ALL_PLAYERS.length) {
    return {
      valid: false,
      error: `Ranking must include exactly ${ALL_PLAYERS.length} players`,
    }
  }

  // Check for duplicates
  const uniquePlayers = new Set(ranking)
  if (uniquePlayers.size !== ranking.length) {
    return { valid: false, error: 'Ranking contains duplicate players' }
  }

  // Check if all players in ranking are valid
  const validPlayersSet = new Set(ALL_PLAYERS)
  for (const player of ranking) {
    if (!validPlayersSet.has(player)) {
      return { valid: false, error: `Invalid player: ${player}` }
    }
  }

  // Check if all players from ALL_PLAYERS are present
  for (const player of ALL_PLAYERS) {
    if (!ranking.includes(player)) {
      return { valid: false, error: `Missing player: ${player}` }
    }
  }

  return { valid: true }
}
