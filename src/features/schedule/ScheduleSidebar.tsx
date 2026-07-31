import { Icon } from '../../components/Icon'

type ScheduleSidebarProps = {
  recommendationApplied: boolean
  onToggleRecommendation: () => void
}

export function ScheduleSidebar({ recommendationApplied, onToggleRecommendation }: ScheduleSidebarProps) {
  return (
    <aside className="side-stack">
      <section className="panel cycle-panel">
        <div className="panel-header">
          <div>
            <span className="section-kicker">Current grow cycle</span>
            <h2>Sweet basil</h2>
          </div>
          <span className="on-track"><Icon name="check" size={13} />On track</span>
        </div>
        <div className="cycle-visual">
          <div className="cycle-ring"><span><strong>31</strong><small>day</small></span></div>
          <div>
            <span>Day 31 of 45</span>
            <strong>14 days to harvest</strong>
            <small>Estimated 13 August</small>
          </div>
        </div>
        <div className="progress-track"><span style={{ width: '68%' }} /></div>
        <div className="cycle-footer"><span>Vegetative</span><strong>68% complete</strong></div>
      </section>

      <section className={recommendationApplied ? 'recommendation-card applied' : 'recommendation-card'}>
        <span className="recommendation-icon">
          <Icon name={recommendationApplied ? 'check' : 'sun'} size={20} />
        </span>
        <div>
          <span>{recommendationApplied ? 'Authorized for today’s schedule' : 'Recommendation · Authorization required'}</span>
          <h3>{recommendationApplied ? 'Light will reduce to 76% at 4 PM' : 'Temporarily reduce light from 82% to 76%'}</h3>
          <p>
            {recommendationApplied
              ? 'The safe schedule will restore the basil growth target when leaf temperature stabilises.'
              : 'Based on rising leaf temperature. This protects basil during the unattended window without slowing growth.'}
          </p>
          <button type="button" onClick={onToggleRecommendation}>
            {recommendationApplied ? 'Revoke authorization' : 'Authorize schedule change'}
            <Icon name={recommendationApplied ? 'x' : 'arrow'} size={14} />
          </button>
        </div>
      </section>

      <section className="panel next-event">
        <span className="clock-icon"><Icon name="clock" size={20} /></span>
        <div>
          <span>Next scheduled change</span>
          <strong>{recommendationApplied ? 'Light reduced to 76%' : 'Lights off'}</strong>
          <small>{recommendationApplied ? 'Today at 4:00 PM · safety adjustment' : 'Today at 6:00 PM · in 7h 18m'}</small>
        </div>
        <Icon name="chevron" size={16} />
      </section>
    </aside>
  )
}
