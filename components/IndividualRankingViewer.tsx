'use client'

import { useState, useEffect, useCallback } from 'react'
import type { IndividualRanking } from '@/types'

interface IndividualRankingViewerProps {
  rankings: IndividualRanking[]
}

export default function IndividualRankingViewer({ rankings }: IndividualRankingViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setCurrentIndex(0)
  }, [rankings])

  const goToPrevious = useCallback(() => {
    if (rankings.length <= 1) return
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : rankings.length - 1))
  }, [rankings.length])

  const goToNext = useCallback(() => {
    if (rankings.length <= 1) return
    setCurrentIndex((prev) => (prev < rankings.length - 1 ? prev + 1 : 0))
  }, [rankings.length])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle arrow keys when not typing in an input/select
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        goToNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        goToPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrevious])

  if (rankings.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-600 text-lg">אין דירוגים אישיים להצגה</p>
      </div>
    )
  }

  const currentRanking = rankings[currentIndex]
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentIndex(Number(e.target.value))
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
      {/* Header with navigation */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">דירוג אישי #{currentIndex + 1}</h3>
            <p className="text-indigo-100 text-sm sm:text-base">
              עודכן: {formatDate(currentRanking.updatedAt)}
            </p>
          </div>

          {/* Mobile: Dropdown selector */}
          <div className="sm:hidden">
            <select
              value={currentIndex}
              onChange={handleSelectChange}
              className="w-full bg-white text-gray-900 rounded-lg px-4 py-2 font-medium border-0 focus:ring-2 focus:ring-indigo-300"
            >
              {rankings.map((_, index) => (
                <option key={index} value={index}>
                  דירוג #{index + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop: Navigation buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-indigo-100 text-sm font-medium">
              {currentIndex + 1} מתוך {rankings.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={goToPrevious}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={rankings.length <= 1}
                aria-label="דירוג קודם"
              >
                קודם →
              </button>
              <button
                onClick={goToNext}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={rankings.length <= 1}
                aria-label="דירוג הבא"
              >
                ← הבא
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: Navigation buttons */}
        <div className="sm:hidden flex justify-between items-center gap-2 mt-4">
          <button
            onClick={goToPrevious}
            className="flex-1 bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-center"
            disabled={rankings.length <= 1}
            aria-label="דירוג קודם"
          >
            קודם →
          </button>
          <span className="text-indigo-100 text-sm font-medium px-2">
            {currentIndex + 1} / {rankings.length}
          </span>
          <button
            onClick={goToNext}
            className="flex-1 bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-center"
            disabled={rankings.length <= 1}
            aria-label="דירוג הבא"
          >
            ← הבא
          </button>
        </div>
      </div>

      {/* Ranking list */}
      <div className="p-4 sm:p-6">
        {currentRanking.ranking.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p>הדירוג הזה ריק</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentRanking.ranking.map((player, index) => (
              <div
                key={`${player}-${index}`}
                className="flex items-center gap-4 bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
                <div className="flex-1 text-lg sm:text-xl font-medium text-gray-900">
                  {player}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User ID (hidden on mobile, shown on desktop as small text) */}
      <div className="px-4 sm:px-6 pb-4 border-t border-gray-200 pt-4">
        <p className="text-xs text-gray-500 text-center sm:text-right">
          מזהה משתמש: {currentRanking.userId.slice(0, 8)}...
        </p>
      </div>
    </div>
  )
}
