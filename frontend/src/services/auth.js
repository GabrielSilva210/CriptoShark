
const API_URL = '/api/auth'

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Não foi possível conectar ao servidor.')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.message || 'Erro inesperado.')
    error.status = response.status
    throw error
  }

  return data
}

export function register({ name, email, password }) {
  return request('/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

export function login({ email, password }) {
  return request('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function logout() {
  return request('/logout', { method: 'POST' })
}

export async function getCurrentUser() {
  try {
    return await request('/me')
  } catch (error) {
    if (error.status === 401) return null
    throw error
  }
}
