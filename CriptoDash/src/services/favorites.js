const API_URL = 'http://localhost:8080/api/favorites'

async function request(path = '', options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: 'include', // envia o cookie de sessão (JSESSIONID)
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Não foi possível conectar ao servidor.')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.message || 'Erro ao atualizar favoritos.')
    error.status = response.status
    throw error
  }

  return data.favorites ?? []
}

export function getFavorites() {
  return request()
}

export function addFavorite(coinId) {
  return request(`/${encodeURIComponent(coinId)}`, { method: 'PUT' })
}

export function removeFavorite(coinId) {
  return request(`/${encodeURIComponent(coinId)}`, { method: 'DELETE' })
}
