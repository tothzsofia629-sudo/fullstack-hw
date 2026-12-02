import type { Alert } from '../types.ts'
import { getJson } from './http.ts'

export function fetchAlerts(): Promise<Alert[]> {
  return getJson<Alert[]>('/alerts')
}
