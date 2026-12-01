import { useQuery } from '@tanstack/react-query'
import { fetchSensors } from '../api/sensorsApi.ts'

export function useSensors() {
  return useQuery({
    queryKey: ['sensors'],
    queryFn: fetchSensors,
  })
}
