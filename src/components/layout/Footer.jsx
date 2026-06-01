import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';
import { personal } from '../../data';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoMark}>KE</span>
              <span>{personal.name}</span>
            </Link>
            <p className={styles.tagline}>
              Building premium digital experiences,<br />one line at a time.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Pages</h3>
              <ul>
                {[['/', 'About Me'], ['/projects', 'Projects']].map(([href, label]) => (
                  <li key={href}><Link to={href} className={styles.link}>{label}</Link></li>
                ))}
              </ul>
            </div>
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Work</h3>
              <ul>
                {[['/services', 'Services'], ['/contact', 'Contact']].map(([href, label]) => (
                  <li key={href}><Link to={href} className={styles.link}>{label}</Link></li>
                ))}
              </ul>
            </div>
          </nav>

          <div className={styles.social}>
            <h3 className={styles.colTitle}>Connect</h3>
            <div className={styles.icons}>
              {[
                { href: personal.github, icon: <FiGithub />, label: 'GitHub' },
                { href: personal.linkedin, icon: <FiLinkedin />, label: 'LinkedIn' },
                { href: personal.twitter, icon: <FiTwitter />, label: 'Twitter' },
                { href: `mailto:${personal.email}`, icon: <FiMail />, label: 'Email' },
              ].map(({ href, icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className={styles.icon} aria-label={label}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {year} {personal.name}. All rights reserved.</p>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            Available for new projects
          </p>
        </div>
      </div>
    </footer>
  );
}
