/**
 * Type definitions for chart data structures.
 */

export interface SadPathData {
  label: string
  value: number
  color: string
}

export interface CallDurationData {
  time: string
  duration: number
}

export interface UserChartData {
  email: string
  chart_type: 'sad_path' | 'call_duration'
  data: SadPathData[] | CallDurationData[]
  updated_at: string
}

