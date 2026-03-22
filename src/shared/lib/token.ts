import Cookies from 'js-cookie'
import { AUTH_CONFIG } from '@shared/config/auth'

const { accessTokenKey, refreshTokenKey, cookieOptions } = AUTH_CONFIG

export const tokenStorage = {
  getAccessToken: () => Cookies.get(accessTokenKey) ?? null,
  setAccessToken: (token: string) => Cookies.set(accessTokenKey, token, cookieOptions),
  removeAccessToken: () => Cookies.remove(accessTokenKey),

  getRefreshToken: () => Cookies.get(refreshTokenKey) ?? null,
  setRefreshToken: (token: string) => Cookies.set(refreshTokenKey, token, cookieOptions),
  removeRefreshToken: () => Cookies.remove(refreshTokenKey),

  clearTokens: () => {
    Cookies.remove(accessTokenKey)
    Cookies.remove(refreshTokenKey)
  },
}
