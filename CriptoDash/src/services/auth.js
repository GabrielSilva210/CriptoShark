const API_URL = 'http://localhost:8080/api/auth'

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: 'include', // envia/recebe o cookie de sessão (JSESSIONID)
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Não foi possível conectar ao servidor. O back-end está rodando?')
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

// Retorna { email } se a sessão é válida, ou null se não estiver logado
export async function getCurrentUser() {
  try {
    return await request('/me')
  } catch (error) {
    if (error.status === 401) return null
    throw error
  }
}
