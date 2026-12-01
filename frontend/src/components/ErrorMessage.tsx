import { ApiError } from '../api/http.ts'
import { formatTimestamp } from '../formatTimestamp.ts'

type ErrorMessageProps = {
  title: string
  error: Error
}

export function ErrorMessage({ title, error }: ErrorMessageProps) {
  return (
    <div role="alert">
      <p>
        <strong>{title}</strong>
      </p>
      <p>{describeError(error)}</p>
      {error instanceof ApiError && (
        <details>
          <summary>Technical details</summary>
          <dl>
            <dt>Status</dt>
            <dd>{error.status ?? 'No response'}</dd>
            <dt>Request</dt>
            <dd>{error.request}</dd>
            <dt>Time</dt>
            <dd>{formatTimestamp(error.occurredAt)}</dd>
          </dl>
        </details>
      )}
    </div>
  )
}

function describeError(error: Error): string {
  if (!(error instanceof ApiError)) {
    return 'An unexpected error occurred.'
  }
  if (error.status === null) {
    return 'The server could not be reached. Check your connection and try again.'
  }
  if (error.status >= 500) {
    return 'Something went wrong on the server. Please try again later.'
  }
  return error.serverMessage ?? 'The request was not accepted.'
}
