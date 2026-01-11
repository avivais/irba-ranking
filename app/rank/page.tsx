'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import PlayerList from '@/components/PlayerList'
import Toast from '@/components/Toast'
import { ALL_PLAYERS } from '@/lib/constants'
import type { ApiMeResponse, ApiMyRankingResponse, ApiSubmitRankingResponse } from '@/types'

export default function RankPage() {
  const router = useRouter()
  const [players, setPlayers] = useState<string[]>(ALL_PLAYERS)
  const [hasRanking, setHasRanking] = useState<boolean | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [submissionMode, setSubmissionMode] = useState<'created' | 'updated' | null>(null)
  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error'
    isVisible: boolean
  }>({ message: '', type: 'success', isVisible: false })

  useEffect(() => {
    async function loadUserData() {
      try {
        // Check if user has existing ranking
        const meRes = await fetch('/api/me')
        if (!meRes.ok) throw new Error('Failed to fetch user data')
        const meData: ApiMeResponse = await meRes.json()
        setHasRanking(meData.hasRanking)

        // Load existing ranking if it exists
        if (meData.hasRanking) {
          const rankingRes = await fetch('/api/my-ranking')
          if (rankingRes.ok) {
            const rankingData: ApiMyRankingResponse = await rankingRes.json()
            if (rankingData.ranking) {
              setPlayers(rankingData.ranking)
            }
          }
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      }
    }

    loadUserData()
  }, [])

  async function handleSubmit() {
    if (isSubmitting) return

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/submit-ranking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ranking: players }),
      })

      const data: ApiSubmitRankingResponse = await response.json()

      if (response.ok && data.ok) {
        setSubmissionMode(data.mode)
        setShowSuccessModal(true)
        setHasRanking(true)
      } else {
        setToast({
          message: 'אירעה שגיאה בשמירת הדירוג. נסה שוב.',
          type: 'error',
          isVisible: true,
        })
      }
    } catch (error) {
      console.error('Error submitting ranking:', error)
      setToast({
        message: 'אירעה שגיאה בשמירת הדירוג. נסה שוב.',
        type: 'error',
        isVisible: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            דירוג שחקנים 🏀
          </h1>

          {hasRanking !== null && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                hasRanking
                  ? 'bg-blue-50 border border-blue-200 text-blue-900'
                  : 'bg-green-50 border border-green-200 text-green-900'
              }`}
            >
              <p className="text-lg font-medium text-center">
                {hasRanking
                  ? 'מצאנו דירוג קודם שלך. זה מצב עדכון.'
                  : 'זה נראה כמו דירוג ראשון שלך.'}
              </p>
            </div>
          )}

          <div className="mb-6">
            <PlayerList players={players} onChange={setPlayers} />
          </div>

          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-md hover:shadow-lg ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isSubmitting
                ? 'שומר...'
                : hasRanking
                ? 'עדכן דירוג'
                : 'שלח דירוג'}
            </button>

            <p className="text-sm text-gray-600 text-center mt-4">
              הדירוג אנונימי ונשמר רק למנהל הקבוצה.
            </p>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => router.push('/')}
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              חזרה לדף הבית ←
            </button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {submissionMode === 'created'
                  ? 'תודה רבה!'
                  : 'תודה על עדכון הדירוג!'}
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {submissionMode === 'created'
                  ? 'הדירוג שלך נשמר בהצלחה. בזכותך נוכל לשפר את האיזון והחוויה של הקבוצה.'
                  : 'הדירוג שלך עודכן בהצלחה. בזכותך נוכל לשפר את האיזון והחוויה של הקבוצה.'
                }
              </p>
              <button
                onClick={() => {
                  setShowSuccessModal(false)
                  router.push('/')
                }}
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-lg transition-colors"
              >
                חזרה לדף הבית
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  )
}
