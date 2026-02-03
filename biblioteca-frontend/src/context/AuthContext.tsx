import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { Conta } from '../types/api'
import { getStoredAuth, setStoredAuth, clearStoredAuth } from '../lib/authStorage'

interface AuthState {
  token: string | null
  conta: Conta | null
}

interface AuthContextValue extends AuthState {
  isAdmin: boolean
  login: (token: string, conta: Conta) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

function loadStored(): AuthState {
  const stored = getStoredAuth()
  if (!stored?.token || !stored?.conta) return { token: null, conta: null }
  return {
    token: stored.token,
    conta: stored.conta as Conta,
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(loadStored)

  useEffect(() => {
    if (state.token && state.conta) {
      setStoredAuth(state.token, state.conta)
    } else {
      clearStoredAuth()
    }
  }, [state.token, state.conta])

  const login = useCallback((token: string, conta: Conta) => {
    setState({ token, conta })
  }, [])

  const logout = useCallback(() => {
    setState({ token: null, conta: null })
  }, [])

  const value: AuthContextValue = {
    ...state,
    isAdmin: state.conta?.papel === 'Admin',
    login,
    logout,
    isAuthenticated: !!state.token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

