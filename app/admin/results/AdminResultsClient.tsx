'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { ApiAdminSummaryResponse, LeaderboardEntry } from '@/types'

export default function AdminResultsClient() {
  const router = useRouter()
  const [data, setData] = useState<ApiAdminSummaryResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchData()
  }, [router])

  async function handleLogout() {
    try {
      const response = await fetch('/api/admin/logout', {
        method: 'POST',
      })
      if (response.ok) {
        router.push('/')
        router.refresh()
      }
    } catch (error) {
      console.error('Error logging out:', error)
      router.push('/')
    }
  }

  async function handleReset() {
    setIsResetting(true)
    try {
      const response = await fetch('/api/admin/reset', {
        method: 'POST',
      })

      if (response.ok) {
        setShowResetConfirm(false)
        // Reload data
        const summaryResponse = await fetch('/api/admin/summary')
        if (summaryResponse.ok) {
          const result: ApiAdminSummaryResponse = await summaryResponse.json()
          setData(result)
        }
      } else {
        setError('אירעה שגיאה באיפוס הנתונים')
      }
    } catch (error) {
      console.error('Error resetting data:', error)
      setError('אירעה שגיאה באיפוס הנתונים')
    } finally {
      setIsResetting(false)
    }
  }

  async function fetchData() {
    try {
      const response = await fetch('/api/admin/summary')
      if (response.status === 401) {
        router.push('/admin')
        return
      }
      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }
      const result: ApiAdminSummaryResponse = await response.json()
      setData(result)
    } catch (err) {
      console.error('Error fetching summary:', err)
      setError('אירעה שגיאה בטעינת הנתונים')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleCopyToClipboard() {
    if (!data || data.leaderboard.length === 0) return

    const text = data.leaderboard
      .map(entry => `${entry.player}, ${entry.rank}`)
      .join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy to clipboard:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">טוען...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={() => router.push('/admin')}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            חזרה להתחברות ←
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
              תוצאות דירוג 🏀
            </h1>
            <div className="flex flex-wrap gap-2 sm:gap-4">
              <button
                onClick={() => router.push('/')}
                className="px-3 py-2 text-sm sm:text-base text-gray-700 hover:text-gray-900 font-medium"
              >
                חזרה לאתר
              </button>
              {data && data.totalRankings > 0 && (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="px-3 py-2 text-sm sm:text-base bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
                >
                  אפס נתונים
                </button>
              )}
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm sm:text-base bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                התנתק
              </button>
            </div>
          </div>

          {data && (
            <>
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-indigo-900 mb-2">
                  סה״כ דירוגים שהתקבלו: {data.totalRankings}
                </h2>
              </div>

              {data.leaderboard.length === 0 ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
                  <p className="text-gray-600 text-lg">
                    עדיין לא התקבלו דירוגים
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      דירוג כללי
                    </h2>
                    <button
                      onClick={handleCopyToClipboard}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
                    >
                      {copied ? 'הועתק!' : 'העתק ללוח'}
                    </button>
                  </div>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-right font-bold text-gray-900">
                          דירוג
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-right font-bold text-gray-900">
                          שחקן
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-right font-bold text-gray-900">
                          ממוצע מיקום
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.leaderboard.map((entry: LeaderboardEntry) => (
                        <tr
                          key={entry.player}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">
                            {entry.rank}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-right font-medium text-gray-900">
                            {entry.player}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-700">
                            {entry.avgPosition.toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              ⚠️ אזהרה
            </h2>
            <p className="text-lg text-gray-700 mb-6 text-center">
              האם אתה בטוח שברצונך למחוק את כל הדירוגים?
            </p>
            <p className="text-sm text-red-600 mb-6 text-center font-medium">
              פעולה זו לא ניתנת לביטול!
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowResetConfirm(false)}
                disabled={isResetting}
                className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                ביטול
              </button>
              <button
                onClick={handleReset}
                disabled={isResetting}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {isResetting ? 'מאפס...' : 'אפס נתונים'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
