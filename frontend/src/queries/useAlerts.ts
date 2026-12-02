import { useQuery } from '@tanstack/react-query'
import { fetchAlerts } from '../api/alertsApi.ts'

const ALERTS_REFRESH_INTERVAL_MS = 5000

export function useAlerts() {
  return useQuery({
    queryKey: ['alerts'],
    queryFn: fetchAlerts,
    refetchInterval: ALERTS_REFRESH_INTERVAL_MS,
  })
}
