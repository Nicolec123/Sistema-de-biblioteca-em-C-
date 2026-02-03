const BASE = '' // usa proxy do Vite para /api -> localhost:5000

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text()
  if (!res.ok) {
    const msg = text || res.statusText
    throw new Error(msg)
  }
  if (!text) return undefined as T
  return JSON.parse(text) as T
}

export const api = {
  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${BASE}${path}`)
    return handleResponse<T>(res)
  },

  async post<T>(path: string, body?: object): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res)
  },

  async put<T>(path: string, body?: object): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res)
  },

  async delete(path: string): Promise<void> {
    const res = await fetch(`${BASE}${path}`, { method: 'DELETE' })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || res.statusText)
    }
  },
}
