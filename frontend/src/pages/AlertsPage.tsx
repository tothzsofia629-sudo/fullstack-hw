import { AlertTable } from '../components/AlertTable.tsx'
import { ErrorMessage } from '../components/ErrorMessage.tsx'
import { useAlerts } from '../queries/useAlerts.ts'
import { useSensors } from '../queries/useSensors.ts'

export function AlertsPage() {
  const alerts = useAlerts()
  const sensors = useSensors()
  const error = alerts.error ?? sensors.error

  return (
    <section>
      <h2>Alerts</h2>
      {(alerts.isPending || sensors.isPending) && <p>Loading alerts…</p>}
      {error && <ErrorMessage title="Could not load alerts." error={error} />}
      {alerts.data && sensors.data && (
        alerts.data.length === 0
          ? <p>No alerts yet.</p>
          : <AlertTable alerts={alerts.data} sensors={sensors.data} />
      )}
    </section>
  )
}
