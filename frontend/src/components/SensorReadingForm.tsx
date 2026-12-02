import { useState, type FormEvent } from 'react'
import { formatTimestamp } from '../formatTimestamp.ts'
import { useCreateSensorReading } from '../queries/useCreateSensorReading.ts'
import { ErrorMessage } from './ErrorMessage.tsx'

type SensorReadingFormProps = {
  sensorId: string
}

type ReadingErrors = {
  value?: string
  timestamp?: string
}

export function SensorReadingForm({ sensorId }: SensorReadingFormProps) {
  const [value, setValue] = useState('')
  const [timestamp, setTimestamp] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const createReading = useCreateSensorReading()

  const errors = isSubmitted ? validateReading(value, timestamp) : {}

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    createReading.reset()
    setIsSubmitted(true)
    if (hasErrors(validateReading(value, timestamp))) {
      return
    }
    createReading.mutate(
      { sensorId, value: Number(value), timestamp },
      {
        onSuccess: () => {
          setValue('')
          setTimestamp('')
          setIsSubmitted(false)
        },
      },
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3>Add reading</h3>
      <div>
        <label htmlFor="reading-value">Value</label>
        <input
          id="reading-value"
          type="number"
          step="any"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={errors.value !== undefined}
          aria-describedby={errors.value ? 'reading-value-error' : undefined}
        />
        {errors.value && (
          <p id="reading-value-error" className="field-error">
            {errors.value}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="reading-timestamp">Timestamp</label>
        <input
          id="reading-timestamp"
          type="datetime-local"
          value={timestamp}
          onChange={(event) => setTimestamp(event.target.value)}
          aria-invalid={errors.timestamp !== undefined}
          aria-describedby={errors.timestamp ? 'reading-timestamp-error' : undefined}
        />
        {errors.timestamp && (
          <p id="reading-timestamp-error" className="field-error">
            {errors.timestamp}
          </p>
        )}
      </div>
      <button type="submit" disabled={createReading.isPending}>
        {createReading.isPending ? 'Saving…' : 'Save reading'}
      </button>
      {createReading.isError && (
        <ErrorMessage title="Could not save the reading." error={createReading.error} />
      )}
      {createReading.isSuccess && (
        <p role="status">
          Saved {createReading.data.value} at {formatTimestamp(createReading.data.timestamp)}.
        </p>
      )}
    </form>
  )
}

function validateReading(value: string, timestamp: string): ReadingErrors {
  const errors: ReadingErrors = {}
  if (value.trim() === '') {
    errors.value = 'Value is required.'
  } else if (!Number.isFinite(Number(value))) {
    errors.value = 'Value must be a number.'
  }
  if (timestamp === '') {
    errors.timestamp = 'Timestamp is required.'
  }
  return errors
}

function hasErrors(errors: ReadingErrors): boolean {
  return errors.value !== undefined || errors.timestamp !== undefined
}
