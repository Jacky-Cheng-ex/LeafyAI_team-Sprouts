import type { IconName } from '../components/Icon'

export type AlertDecision = 'pending' | 'authorized' | 'rejected'

export type ControlKey = 'fan' | 'light' | 'ph' | 'ec'

export type ControlValues = Record<ControlKey, number>

export type ControlSetting = {
  label: string
  description: string
  liveValue: string
  liveNote: string
  alert?: boolean
  icon: IconName
  min: number
  max: number
  step: number
  unit: string
  tone: string
}

export type Metric = {
  label: string
  value: string
  note: string
  icon: IconName
  tone: string
  alert?: boolean
}

export type MonitorRange = '24H' | '7D' | '30D'

export type TrendSeries = {
  label: string
  value: string
  target: string
  tone: string
  path: string
  pointY: number
  alert?: boolean
}
