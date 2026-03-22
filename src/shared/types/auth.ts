import type { Role, User } from './user'

export interface LoginCredentials {
  email: string
  password: string
}

export interface TokenPayload {
  sub: string
  role: Role
  permissions: string[]
  exp: number
  iat: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface LoginResponse {
  user: User
  tokens: AuthTokens
}