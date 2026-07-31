import { Icon } from '../../components/Icon'
import type { ControlKey, ControlSetting } from '../../types/dashboard'

type ControlRowProps = {
  controlKey: ControlKey
  setting: ControlSetting
  value: number
  manualMode: boolean
  onChange: (key: ControlKey, value: number) => void
}

function formatValue(value: number, setting: ControlSetting) {
  const precision = setting.step < 1 ? 1 : 0
  return `${value.toFixed(precision)}${setting.unit}`
}

export function ControlRow({ controlKey, setting, value, manualMode, onChange }: ControlRowProps) {
  const changeBy = (delta: number) => onChange(controlKey, value + delta)

  return (
    <div className="control-row">
      <span className={`control-icon ${setting.tone}`}><Icon name={setting.icon} size={20} /></span>
      <div className="control-name">
        <strong>{setting.label}</strong>
        <small>{setting.description}</small>
        <span className={setting.alert ? 'live-reading alert' : 'live-reading'}>
          <i />Live now: <b>{setting.liveValue}</b>
          <em>{setting.liveNote}</em>
        </span>
      </div>

      <div className="slider-wrap">
        <input
          type="range"
          min={setting.min}
          max={setting.max}
          step={setting.step}
          value={value}
          disabled={!manualMode}
          onChange={(event) => onChange(controlKey, Number(event.target.value))}
          aria-label={`${setting.label} setting`}
        />
        <div className="slider-limits">
          <span>{formatValue(setting.min, setting)}</span>
          <span>{formatValue(setting.max, setting)}</span>
        </div>
      </div>

      <div className="stepper">
        <button
          type="button"
          disabled={!manualMode}
          onClick={() => changeBy(-setting.step)}
          aria-label={`Decrease ${setting.label}`}
        >
          <Icon name="minus" size={15} />
        </button>
        <output aria-live="polite">{formatValue(value, setting)}</output>
        <button
          type="button"
          disabled={!manualMode}
          onClick={() => changeBy(setting.step)}
          aria-label={`Increase ${setting.label}`}
        >
          <Icon name="plus" size={15} />
        </button>
      </div>
    </div>
  )
}
