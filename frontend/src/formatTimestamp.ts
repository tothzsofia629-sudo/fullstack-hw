export function formatTimestamp(timestamp: string | Date): string {
  return new Date(timestamp).toLocaleString()
}
