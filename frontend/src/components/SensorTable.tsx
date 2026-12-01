import { Link } from 'react-router'
import type { Sensor, SensorType } from '../types.ts'

const SENSOR_TYPE_LABELS: Record<SensorType, string> = {
  TEMPERATURE: 'Temperature',
  HUMIDITY: 'Humidity',
  ATMOSPHERIC_PRESSURE: 'Atmospheric pressure',
}

type SensorTableProps = {
  sensors: Sensor[]
}

export function SensorTable({ sensors }: SensorTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        {sensors.map((sensor) => (
          <tr key={sensor.id}>
            <td>
              <Link to={`/sensors/${sensor.id}`}>{sensor.name}</Link>
            </td>
            <td>{SENSOR_TYPE_LABELS[sensor.type]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
