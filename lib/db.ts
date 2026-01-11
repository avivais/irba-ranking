import Database from 'better-sqlite3'
import path from 'path'

const DB_PATH = path.join(process.cwd(), 'data', 'irba.sqlite')

let dbInstance: Database.Database | null = null

export interface DatabaseRanking {
  user_id: string
  ranking_json: string
  updated_at: string
}

function getDatabase(): Database.Database {
  if (dbInstance) {
    return dbInstance
  }

  // Initialize synchronously (better-sqlite3 requires this)
  const dataDir = path.dirname(DB_PATH)
  try {
    require('fs').mkdirSync(dataDir, { recursive: true })
  } catch (err) {
    // Directory might already exist
  }

  dbInstance = new Database(DB_PATH)

  // Enable WAL mode for better concurrency
  dbInstance.pragma('journal_mode = WAL')

  // Create table if not exists
  dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS rankings (
      user_id TEXT PRIMARY KEY,
      ranking_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `)

  return dbInstance
}

export function getRanking(userId: string): string[] | null {
  const db = getDatabase()
  const row = db.prepare('SELECT ranking_json FROM rankings WHERE user_id = ?').get(userId) as { ranking_json: string } | undefined

  if (!row) {
    return null
  }

  try {
    return JSON.parse(row.ranking_json)
  } catch {
    return null
  }
}

export function upsertRanking(userId: string, ranking: string[]): void {
  const db = getDatabase()
  const now = new Date().toISOString()
  const rankingJson = JSON.stringify(ranking)

  db.prepare(
    'INSERT OR REPLACE INTO rankings (user_id, ranking_json, updated_at) VALUES (?, ?, ?)'
  ).run(userId, rankingJson, now)
}

export function getAllRankings(): DatabaseRanking[] {
  const db = getDatabase()
  return db.prepare('SELECT * FROM rankings').all() as DatabaseRanking[]
}

export function getRankingCount(): number {
  const db = getDatabase()
  const result = db.prepare('SELECT COUNT(*) as count FROM rankings').get() as { count: number }
  return result.count
}

export function deleteAllRankings(): void {
  const db = getDatabase()
  db.prepare('DELETE FROM rankings').run()
}

// Initialize database on module load
getDatabase()
