import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { authClient } from '@features/auth/api/authClient'
import { tokenStorage } from '@shared/lib/token'
import type { LoginCredentials } from '@shared/types/auth'
import type { User } from '@shared/types/user'

interface AuthState {
  user: User | null
  isLoggedIn: boolean
  isLoading: boolean
  error: string | null
}

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

export type AuthStore = AuthState & AuthActions

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null })
        try {
          const { user, tokens } = await authClient.login(credentials)
          tokenStorage.setAccessToken(tokens.accessToken)
          tokenStorage.setRefreshToken(tokens.refreshToken)
          set({ user, isLoggedIn: true })
        } catch (err) {
          set({ error: err instanceof Error ? err.message : 'Login failed' })
        } finally {
          set({ isLoading: false })
        }
      },

      logout: async () => {
        try {
          await authClient.logout()
        } finally {
          tokenStorage.clearTokens()
          set({ user: null, isLoggedIn: false, error: null })
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-session',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ user: state.user, isLoggedIn: state.isLoggedIn }),
    },
  ),
)
