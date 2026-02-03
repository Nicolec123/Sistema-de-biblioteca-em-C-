const STORAGE_KEY = 'biblioteca_auth'

export interface StoredAuth {
  token: string
  conta: { id: number; login: string; nomeExibicao: string; papel: string; ativo: boolean }
}

export function getStoredToken(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as StoredAuth
    return data.token ?? null
  } catch {
    return null
  }
}

export function getStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredAuth
  } catch {
    return null
  }
}

export function setStoredAuth(token: string, conta: StoredAuth['conta']): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, conta }))
}

export function clearStoredAuth(): void {
  localStorage.removeItem(STORAGE_KEY)
}
