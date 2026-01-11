import { cookies } from 'next/headers'
import { v4 as uuidv4 } from 'uuid'

const UID_COOKIE_NAME = 'irba_uid'
const ADMIN_COOKIE_NAME = 'irba_admin'
const ADMIN_COOKIE_VALUE = '1'
const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

export async function getOrCreateUid(): Promise<string> {
  const cookieStore = await cookies()
  const existingUid = cookieStore.get(UID_COOKIE_NAME)

  if (existingUid?.value) {
    return existingUid.value
  }

  const newUid = uuidv4()
  cookieStore.set(UID_COOKIE_NAME, newUid, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365, // 1 year
    path: '/',
  })

  return newUid
}

export async function getUid(): Promise<string | null> {
  const cookieStore = await cookies()
  const uidCookie = cookieStore.get(UID_COOKIE_NAME)
  return uidCookie?.value || null
}

export async function checkAdminCookie(): Promise<boolean> {
  const cookieStore = await cookies()
  const adminCookie = cookieStore.get(ADMIN_COOKIE_NAME)
  return adminCookie?.value === ADMIN_COOKIE_VALUE
}

export async function setAdminCookie(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(ADMIN_COOKIE_NAME, ADMIN_COOKIE_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: ADMIN_COOKIE_MAX_AGE,
    path: '/',
  })
}

export async function clearAdminCookie(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(ADMIN_COOKIE_NAME)
}
