export type SensorType = 'TEMPERATURE' | 'HUMIDITY' | 'ATMOSPHERIC_PRESSURE'

export type Sensor = {
  id: string
  name: string
  type: SensorType
}
