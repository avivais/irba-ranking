import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IRBA2026 Ranking 🏀',
  description: 'מערכת הדירוג של הקבוצה',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  )
}
