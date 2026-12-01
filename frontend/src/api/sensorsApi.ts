import type { Sensor } from '../types.ts'
import { getJson } from './http.ts'

export function fetchSensors(): Promise<Sensor[]> {
  return getJson<Sensor[]>('/sensors')
}
