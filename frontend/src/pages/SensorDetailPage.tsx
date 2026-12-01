import { Link, useParams } from 'react-router'
import { ErrorMessage } from '../components/ErrorMessage.tsx'
import { SensorReadingForm } from '../components/SensorReadingForm.tsx'
import { useSensors } from '../queries/useSensors.ts'

export function SensorDetailPage() {
  const { sensorId } = useParams()
  const { data: sensors, isPending, isError, error } = useSensors()
  const sensor = sensors?.find((candidate) => candidate.id === sensorId)

  return (
    <section>
      <Link to="/sensors">← Back to sensors</Link>
      {isPending && <p>Loading sensor…</p>}
      {isError && <ErrorMessage title="Could not load the sensor." error={error} />}
      {sensors && !sensor && <p>Sensor not found.</p>}
      {sensor && (
        <>
          <h2>{sensor.name}</h2>
          <SensorReadingForm sensorId={sensor.id} />
        </>
      )}
    </section>
  )
}
