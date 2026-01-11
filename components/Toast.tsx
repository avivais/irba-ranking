'use client'

import { useEffect } from 'react'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  isVisible: boolean
  onClose: () => void
  duration?: number
}

export default function Toast({
  message,
  type = 'success',
  isVisible,
  onClose,
  duration = 3000,
}: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!isVisible) return null

  return (
    <div
      className={`fixed top-4 left-4 right-4 z-50 flex justify-center animate-fade-in`}
      style={{ animation: 'fadeIn 0.3s ease-in' }}
    >
      <div
        className={`max-w-md w-full rounded-lg shadow-lg p-4 ${
          type === 'success'
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="font-medium text-center flex-1">{message}</p>
          <button
            onClick={onClose}
            className={`ml-4 text-lg font-bold ${
              type === 'success' ? 'text-green-600' : 'text-red-600'
            } hover:opacity-70`}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  )
}
