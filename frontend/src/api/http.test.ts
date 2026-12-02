import { describe, expect, it, vi } from 'vitest'
import { ApiError, getJson, postJson } from './http.ts'

describe('http', () => {
  it('sends JSON to the API and returns the parsed response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ id: 1 }))
    vi.stubGlobal('fetch', fetchMock)

    const result = await postJson('/sensor-readings', { value: 21.5 })

    expect(result).toEqual({ id: 1 })
    expect(fetchMock).toHaveBeenCalledWith('/api/sensor-readings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: 21.5 }),
    })
  })

  it('turns an error response into an ApiError with the server message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ message: 'Sensor not found: 42' }, { status: 404 })),
    )

    const error = await getJson('/sensors/42').catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      status: 404,
      request: 'GET /sensors/42',
      serverMessage: 'Sensor not found: 42',
    })
  })

  it('reports an unreachable server with no status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const error = await getJson('/sensors').catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: null, request: 'GET /sensors', serverMessage: null })
  })
})
