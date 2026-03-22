import axios from 'axios'
import { env } from '@shared/config/env'
import { tokenStorage } from '@shared/lib/token'
import { API_ENDPOINTS } from '@shared/config/api'
import type { AuthTokens } from '@shared/types/auth'
import type { ApiResponse } from '@shared/types/api'

let isRefreshing = false
let refreshQueue: Array<(token: string) => void> = []

const http = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config

    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error)
    }

    original._retry = true

    if (isRefreshing) {
      return new Promise((resolve) => {
        refreshQueue.push((newToken) => {
          original.headers.Authorization = `Bearer ${newToken}`
          resolve(http(original))
        })
      })
    }

    isRefreshing = true
    const refreshToken = tokenStorage.getRefreshToken()

    if (!refreshToken) {
      tokenStorage.clearTokens()
      window.location.href = '/login'
      return Promise.reject(error)
    }

    try {
      const res = await axios.post<ApiResponse<AuthTokens>>(API_ENDPOINTS.AUTH.REFRESH, {
        refreshToken,
      })
      const { accessToken, refreshToken: newRefresh } = res.data.data
      tokenStorage.setAccessToken(accessToken)
      tokenStorage.setRefreshToken(newRefresh)

      refreshQueue.forEach((cb) => cb(accessToken))
      refreshQueue = []

      original.headers.Authorization = `Bearer ${accessToken}`
      return http(original)
    } catch {
      tokenStorage.clearTokens()
      window.location.href = '/login'
      return Promise.reject(error)
    } finally {
      isRefreshing = false
    }
  },
)

export { http }
