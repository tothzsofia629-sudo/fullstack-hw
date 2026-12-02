import type { NewSensorReading, SensorReading } from '../types.ts'
import { postJson } from './http.ts'

export function createSensorReading(reading: NewSensorReading): Promise<SensorReading> {
  return postJson<SensorReading>('/sensor-readings', reading)
}
