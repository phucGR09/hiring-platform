import { http } from '@shared/lib/http'
import { API_ENDPOINTS } from '@shared/config/api'
import type { ApiResponse } from '@shared/types/api'
import type { LoginCredentials, LoginResponse, AuthTokens } from '@shared/types/auth'
import type { User } from '@shared/types/user'

export const authClient = {
  login: (credentials: LoginCredentials) =>
    http.post<ApiResponse<LoginResponse>>(API_ENDPOINTS.AUTH.LOGIN, credentials)
      .then((res) => res.data.data),

  logout: () =>
    http.post<ApiResponse<null>>(API_ENDPOINTS.AUTH.LOGOUT),

  refresh: (refreshToken: string) =>
    http.post<ApiResponse<AuthTokens>>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken })
      .then((res) => res.data.data),

  getMe: () =>
    http.get<ApiResponse<User>>(API_ENDPOINTS.AUTH.ME)
      .then((res) => res.data.data),
}
