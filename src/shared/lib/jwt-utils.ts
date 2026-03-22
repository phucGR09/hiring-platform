// utils/jwt.utils.ts
import type { TokenPayload } from '@shared/types/auth'

export function decodeToken(token: string): TokenPayload | null {
  try {
    const base64 = token.split('.')[1]
    return JSON.parse(atob(base64)) as TokenPayload
  } catch {
    return null
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token)
  if (!payload) return true
  return payload.exp * 1000 < Date.now()
}