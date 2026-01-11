import { redirect } from 'next/navigation'
import { checkAdminCookie } from '@/lib/cookies'
import AdminResultsClient from './AdminResultsClient'

export default async function AdminResultsPage() {
  const isAdmin = await checkAdminCookie()

  if (!isAdmin) {
    redirect('/admin')
  }

  return <AdminResultsClient />
}
