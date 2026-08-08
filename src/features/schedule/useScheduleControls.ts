import { useEffect, useState } from 'react'
import { controlKeys, controlSettings, scheduledValues } from '../../data/dashboard'
import type { ControlKey } from '../../types/dashboard'

function durationInSeconds(key: ControlKey, duration: number) {
  return controlSettings[key].durationUnit === 'min' ? duration * 60 : duration
}

export function useScheduleControls() {
  const [manualMode, setManualMode] = useState(false)
  const [controls, setControls] = useState(scheduledValues)
  const [saved, setSaved] = useState(false)
  const [recommendationApplied, setRecommendationApplied] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setControls((current) => {
        const next = { ...current }

        controlKeys.forEach((key) => {
          const control = current[key]

          if (control.enabled) {
            const remainingSeconds = Math.max(0, control.remainingSeconds - 1)

            next[key] = remainingSeconds === 0
              ? {
                  ...control,
                  enabled: false,
                  elapsedSeconds: 0,
                  remainingSeconds: 0,
                  nextStartSeconds: controlSettings[key].restartDelaySeconds,
                }
              : {
                  ...control,
                  elapsedSeconds: control.elapsedSeconds + 1,
                  remainingSeconds,
                }
          } else {
            const nextStartSeconds = Math.max(0, control.nextStartSeconds - 1)

            next[key] = nextStartSeconds === 0
              ? {
                  ...control,
                  enabled: true,
                  elapsedSeconds: 0,
                  remainingSeconds: durationInSeconds(key, control.duration),
                  nextStartSeconds: 0,
                }
              : {
                  ...control,
                  nextStartSeconds,
                }
          }
        })

        return next
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const changeControlDuration = (key: ControlKey, value: number) => {
    const { min, max } = controlSettings[key]
    const clampedValue = Math.min(max, Math.max(min, value))

    setControls((current) => ({
      ...current,
      [key]: {
        ...current[key],
        duration: Math.round(clampedValue),
        remainingSeconds: current[key].enabled
          ? Math.max(0, durationInSeconds(key, Math.round(clampedValue)) - current[key].elapsedSeconds)
          : 0,
      },
    }))
    setSaved(false)
  }

  const toggleControl = (key: ControlKey) => {
    setControls((current) => ({
      ...current,
      [key]: {
        ...current[key],
        enabled: !current[key].enabled,
        elapsedSeconds: 0,
        remainingSeconds: current[key].enabled
          ? 0
          : durationInSeconds(key, current[key].duration),
        nextStartSeconds: current[key].enabled
          ? controlSettings[key].restartDelaySeconds
          : 0,
      },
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
      light: nextApplied
        ? {
            ...current.light,
            duration: 690,
            remainingSeconds: current.light.enabled
              ? Math.max(0, 690 * 60 - current.light.elapsedSeconds)
              : 0,
          }
        : { ...scheduledValues.light },
    }))
  }

  return {
    manualMode,
    controls,
    saved,
    recommendationApplied,
    changeControlDuration,
    toggleControl,
    enableManualMode: () => setManualMode(true),
    resetSchedule,
    saveManualSettings: () => setSaved(true),
    toggleRecommendation,
  }
}
