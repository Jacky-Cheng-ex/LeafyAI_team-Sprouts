import { Icon } from '../../components/Icon'
import { metrics } from '../../data/dashboard'

export function HealthOverview() {
  return (
    <section className="overview-strip" aria-label="Current greenhouse conditions">
      <div className="health-summary attention">
        <span className="health-icon"><Icon name="leaf" size={23} /></span>
        <div><span>Greenhouse health</span><strong>Action needed</strong></div>
        <span className="health-score">84 / 100</span>
      </div>
      <div className="metric-grid">
        {metrics.map((metric) => (
          <article className={metric.alert ? 'metric-card alert' : 'metric-card'} key={metric.label}>
            <span className={`metric-icon ${metric.tone}`}><Icon name={metric.icon} size={18} /></span>
            <div>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small><i />{metric.note}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
