export type SensorType = 'TEMPERATURE' | 'HUMIDITY' | 'ATMOSPHERIC_PRESSURE'

export type Sensor = {
  id: string
  name: string
  type: SensorType
}

export type SensorReading = {
  id: number
  sensorId: string
  value: number
  timestamp: string
}

export type NewSensorReading = Omit<SensorReading, 'id'>
