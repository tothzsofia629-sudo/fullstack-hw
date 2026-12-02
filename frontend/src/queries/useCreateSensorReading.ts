import { useMutation } from '@tanstack/react-query'
import { createSensorReading } from '../api/sensorReadingsApi.ts'

export function useCreateSensorReading() {
  return useMutation({
    mutationFn: createSensorReading,
  })
}
