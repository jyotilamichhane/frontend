import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api.js'
import Logo from './Logo.jsx'

function Footer() {
  const [settings, setSettings] = useState(null)
  const year = new Date().getFullYear()

  useEffect(() => {
    api.get('/sitesettings').then(res => setSettings(res.data)).catch(() => {})
  }, [])

  const socialLinks = settings ? [
    { label: 'LinkedIn', url: settings.linkedInUrl },
    { label: 'YouTube', url: settings.youTubeUrl },
    { label: 'GitHub', url: settings.gitHubUrl },
    { label: 'Twitter (X)', url: settings.twitterUrl },
    { label: 'Facebook', url: settings.facebookUrl },
  ].filter(s => s.url) : []

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-col footer-col-about">
          <div className="footer-brand"><Logo variant="light" size={30} /></div>
          {settings?.aboutUs && <p>{settings.aboutUs}</p>}
        </div>

        <div className="footer-col">
          <h4>Main</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/videos">Videos</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            {settings?.contactEmail && <li><a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a></li>}
            {settings?.contactPhone && <li><a href={`tel:${settings.contactPhone}`}>{settings.contactPhone}</a></li>}
            {!settings?.contactEmail && !settings?.contactPhone && <li className="muted">Add contact details in Manage → Site Settings.</li>}
          </ul>
        </div>

        {socialLinks.length > 0 && (
          <div className="footer-col">
            <h4>Social</h4>
            <ul>
              {socialLinks.map(s => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="site-footer-bottom">
        <span>© {year} CodeWithJyoti — Built with .NET, SQL &amp; Azure</span>
      </div>
    </footer>
  )
}

export default Footer
