import { ErrorMessage } from '../components/ErrorMessage.tsx'
import { SensorTable } from '../components/SensorTable.tsx'
import { useSensors } from '../queries/useSensors.ts'

export function SensorsPage() {
  const { data: sensors, isPending, isError, error } = useSensors()

  return (
    <section>
      <h2>Sensors</h2>
      {isPending && <p>Loading sensors…</p>}
      {isError && <ErrorMessage title="Could not load sensors." error={error} />}
      {sensors?.length === 0 && <p>No sensors yet.</p>}
      {sensors && sensors.length > 0 && <SensorTable sensors={sensors} />}
    </section>
  )
}
