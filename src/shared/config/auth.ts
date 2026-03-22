export const AUTH_CONFIG = {
  accessTokenKey: 'access_token',
  refreshTokenKey: 'refresh_token',
  // Client-side cookie options (js-cookie) — no httpOnly
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    expires: 7, // days
  },
} as const