import { useAuthStore } from '@stores/authStore'
import type { Role } from '@shared/types/user'

export function useAuth() {
  const { user, isLoggedIn, isLoading, error, login, logout, clearError } = useAuthStore()

  const hasPermission = (permission: string) =>
    user?.permissions.includes(permission) ?? false

  const isRole = (role: Role) => user?.role === role

  return { user, isLoggedIn, isLoading, error, login, logout, clearError, hasPermission, isRole }
}
