import { getStoredToken, clearStoredAuth } from '../lib/authStorage'

const BASE = ''

function getHeaders(includeAuth: boolean): HeadersInit {
  const headers: HeadersInit = { 'Content-Type': 'application/json' }
  if (includeAuth) {
    const token = getStoredToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

async function handleResponse<T>(res: Response, path: string): Promise<T> {
  const text = await res.text()
  // 401 no login = credenciais inválidas (não é sessão expirada)
  if (res.status === 401) {
    const isLogin = path === '/api/auth/login'
    if (!isLogin) {
      clearStoredAuth()
      window.location.href = '/login'
      throw new Error('Sessão expirada. Faça login novamente.')
    }
    throw new Error(text || 'Login ou senha inválidos.')
  }
  if (!res.ok) {
    const msg = text || res.statusText
    throw new Error(msg)
  }
  if (!text) return undefined as T
  return JSON.parse(text) as T
}

export const api = {
  async get<T>(path: string, auth = true): Promise<T> {
    const res = await fetch(`${BASE}${path}`, { headers: getHeaders(auth) })
    return handleResponse<T>(res, path)
  },

  async post<T>(path: string, body?: object, auth = true): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: getHeaders(auth),
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res, path)
  },

  async put<T>(path: string, body?: object, auth = true): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
      method: 'PUT',
      headers: getHeaders(auth),
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res, path)
  },

  async delete(path: string, auth = true): Promise<void> {
    const res = await fetch(`${BASE}${path}`, {
      method: 'DELETE',
      headers: getHeaders(auth),
    })
    if (res.status === 401) {
      clearStoredAuth()
      window.location.href = '/login'
      throw new Error('Sessão expirada.')
    }
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || res.statusText)
    }
  },
}
