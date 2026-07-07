const API_BASE_URL = '/api'

function buildHeaders(token) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

async function parseResponse(response) {
  const isJson = response.headers.get('content-type')?.includes('application/json')
  const body = isJson ? await response.json() : null

  if (!response.ok) {
    const message = body && body.error ? body.error : 'Something went wrong'
    throw new Error(message)
  }

  return body
}

async function apiGet(path, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'GET',
    headers: buildHeaders(token)
  })
  return parseResponse(response)
}

async function apiPost(path, payload, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: buildHeaders(token),
    body: JSON.stringify(payload)
  })
  return parseResponse(response)
}

async function apiPatch(path, payload, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PATCH',
    headers: buildHeaders(token),
    body: JSON.stringify(payload || {})
  })
  return parseResponse(response)
}

export { apiGet, apiPost, apiPatch }
