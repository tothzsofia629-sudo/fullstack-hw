const API_BASE_URL = '/api'

export class ApiError extends Error {
  readonly status: number | null
  readonly request: string
  readonly serverMessage: string | null
  readonly occurredAt: Date

  constructor(status: number | null, request: string, serverMessage: string | null) {
    super(serverMessage ?? `Request failed: ${request}`)
    this.name = 'ApiError'
    this.status = status
    this.request = request
    this.serverMessage = serverMessage
    this.occurredAt = new Date()
  }
}

export function getJson<T>(path: string): Promise<T> {
  return request<T>('GET', path)
}

export function postJson<T>(path: string, body: unknown): Promise<T> {
  return request<T>('POST', path, body)
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const description = `${method} ${path}`
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(null, description, null)
  }
  if (!response.ok) {
    throw new ApiError(response.status, description, await readServerMessage(response))
  }
  return response.json() as Promise<T>
}

async function readServerMessage(response: Response): Promise<string | null> {
  try {
    const body = await response.json()
    return body?.message || null
  } catch {
    return null
  }
}
