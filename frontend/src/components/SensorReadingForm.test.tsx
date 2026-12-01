import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SensorReadingForm } from './SensorReadingForm.tsx'

const SENSOR_ID = 'e3242ea2-0514-46d3-aad8-b2012980c41c'

function renderForm() {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <SensorReadingForm sensorId={SENSOR_ID} />
    </QueryClientProvider>,
  )
  return userEvent.setup()
}

async function fillInAndSubmit(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Value'), '21.5')
  await user.type(screen.getByLabelText('Timestamp'), '2026-12-01T14:30')
  await user.click(screen.getByRole('button', { name: 'Save reading' }))
}

describe('SensorReadingForm', () => {
  it('shows validation errors and sends nothing when the form is empty', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const user = renderForm()

    await user.click(screen.getByRole('button', { name: 'Save reading' }))

    expect(screen.getByText('Value is required.')).toBeInTheDocument()
    expect(screen.getByText('Timestamp is required.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('submits a valid reading and shows what was saved', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      Response.json({ id: 1, sensorId: SENSOR_ID, value: 21.5, timestamp: '2026-12-01T14:30:00' }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const user = renderForm()

    await fillInAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent('Saved 21.5')
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/sensor-readings',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ sensorId: SENSOR_ID, value: 21.5, timestamp: '2026-12-01T14:30' }),
      }),
    )
  })

  it('shows the server message when saving fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ message: 'Sensor not found' }, { status: 404 })),
    )
    const user = renderForm()

    await fillInAndSubmit(user)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Could not save the reading.')
    expect(alert).toHaveTextContent('Sensor not found')
  })
})
