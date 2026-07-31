import { Icon } from './Icon'

type AppSidebarProps = {
  open: boolean
  onClose: () => void
}

const primaryLinks = [
  { href: '#overview', icon: 'grid' as const, label: 'Overview' },
  { href: '#alerts', icon: 'alert' as const, label: 'Alerts', badge: '1' },
  { href: '#schedule', icon: 'schedule' as const, label: 'Schedule' },
  { href: '#monitoring', icon: 'activity' as const, label: 'Monitoring' },
  { href: '#devices', icon: 'device' as const, label: 'Devices' },
]

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  return (
    <>
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <span className="brand-mark"><Icon name="leaf" size={21} /></span>
          <span>Leafy<span className="brand-dot">.</span></span>
        </div>

        <div className="site-switcher">
          <span className="site-icon"><Icon name="grid" size={18} /></span>
          <div>
            <small>Greenhouse</small>
            <strong>Northside Farm</strong>
          </div>
          <Icon name="chevron" size={15} />
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          {primaryLinks.map(({ href, icon, label, badge }, index) => (
            <a className={index === 0 ? 'active' : undefined} href={href} onClick={onClose} key={href}>
              <Icon name={icon} />
              {label}
              {badge && <span className="nav-alert-count">{badge}</span>}
            </a>
          ))}
        </nav>

        <div className="system-status">
          <span className="status-orbit"><i /></span>
          <div>
            <strong>All devices online</strong>
            <small>1 environmental alert</small>
          </div>
        </div>

        <nav className="secondary-nav" aria-label="Secondary navigation">
          <a href="#settings"><Icon name="settings" />Settings</a>
          <a href="#help"><Icon name="help" />Help centre</a>
        </nav>

        <div className="profile">
          <div className="avatar">AM</div>
          <div><strong>Alex Morgan</strong><span>Farm manager</span></div>
          <button type="button" aria-label="Profile options"><Icon name="more" size={18} /></button>
        </div>
      </aside>

      {open && <button className="scrim" type="button" aria-label="Close navigation" onClick={onClose} />}
    </>
  )
}
