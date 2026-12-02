import { formatTimestamp } from '../formatTimestamp.ts'
import type { Alert, Sensor } from '../types.ts'

type AlertTableProps = {
  alerts: Alert[]
  sensors: Sensor[]
}

export function AlertTable({ alerts, sensors }: AlertTableProps) {
  const sensorNames = new Map(sensors.map((sensor) => [sensor.id, sensor.name]))

  return (
    <table>
      <thead>
        <tr>
          <th>Time</th>
          <th>Sensor</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {alerts.map((alert) => (
          <tr key={alert.id}>
            <td>{formatTimestamp(alert.timestamp)}</td>
            <td>{sensorNames.get(alert.sensorId) ?? 'Unknown sensor'}</td>
            <td>{alert.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
