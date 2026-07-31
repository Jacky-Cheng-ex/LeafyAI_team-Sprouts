import { useState } from 'react'
import { controlSettings, scheduledValues } from '../../data/dashboard'
import type { ControlKey } from '../../types/dashboard'

export function useScheduleControls() {
  const [manualMode, setManualMode] = useState(false)
  const [controls, setControls] = useState(scheduledValues)
  const [saved, setSaved] = useState(false)
  const [recommendationApplied, setRecommendationApplied] = useState(false)

  const changeControl = (key: ControlKey, value: number) => {
    const { min, max } = controlSettings[key]
    const clampedValue = Math.min(max, Math.max(min, value))

    setControls((current) => ({
      ...current,
      [key]: Number(clampedValue.toFixed(1)),
    }))
    setSaved(false)
  }

  const resetSchedule = () => {
    setControls(scheduledValues)
    setManualMode(false)
    setSaved(false)
  }

  const toggleRecommendation = () => {
    const nextApplied = !recommendationApplied

    setRecommendationApplied(nextApplied)
    setControls((current) => ({
      ...current,
      light: nextApplied ? 76 : scheduledValues.light,
    }))
  }

  return {
    manualMode,
    controls,
    saved,
    recommendationApplied,
    changeControl,
    enableManualMode: () => setManualMode(true),
    resetSchedule,
    saveManualSettings: () => setSaved(true),
    toggleRecommendation,
  }
}
