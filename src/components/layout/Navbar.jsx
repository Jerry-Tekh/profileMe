import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi';
import { useTheme } from '../../context/ThemeContext';
import { personal } from '../../data';
import styles from './Navbar.module.css';

const links = [
  { href: '/',           label: 'About Me'   },
  { href: '/projects',   label: 'Projects'   },
  { href: '/services',   label: 'Services'   },
  { href: '/contact',    label: 'Contact'    },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const menuRef  = useRef(null);
  const btnRef   = useRef(null);

  /* Close on scroll past threshold */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (window.scrollY > 80) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close on route change */
  useEffect(() => { setMenuOpen(false); }, [location]);

  /* Close on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        btnRef.current  && !btnRef.current.contains(e.target)
      ) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  /* Trap focus / Esc key */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [menuOpen]);

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo} aria-label={`${personal.name} - Home`}>
          <span className={styles.logoMark}>KE</span>
          <span className={styles.logoText}>{personal.name}</span>
        </Link>

        {/* Desktop links */}
        <ul className={styles.links} role="list">
          {links.map(link => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`${styles.link} ${location.pathname === link.href ? styles.active : ''}`}
                aria-current={location.pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                {location.pathname === link.href && (
                  <motion.span
                    className={styles.activeDot}
                    layoutId="activeNavDot"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.themeBtn}
            onClick={toggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{    rotate:  90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {theme === 'light' ? <HiMoon size={18} /> : <HiSun size={18} />}
            </motion.span>
          </button>

          <Link to="/contact" className={styles.ctaBtn}>
            Hire Me
          </Link>

          {/* Hamburger — mobile only */}
          <button
            ref={btnRef}
            className={styles.menuBtn}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-dropdown"
          >
            <motion.span
              key={menuOpen ? 'open' : 'closed'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </motion.span>
          </button>
        </div>
      </div>

      {/* ── Dropdown menu (mobile) ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-dropdown"
            ref={menuRef}
            className={styles.dropdown}
            initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0,  scaleY: 1    }}
            exit={{    opacity: 0, y: -8, scaleY: 0.95 }}
            transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ originY: 0 }}
            role="menu"
            aria-label="Mobile navigation menu"
          >
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0  }}
                transition={{ delay: i * 0.05, duration: 0.25 }}
              >
                <Link
                  to={link.href}
                  className={`${styles.dropLink} ${location.pathname === link.href ? styles.dropLinkActive : ''}`}
                  role="menuitem"
                >
                  {link.label}
                  {location.pathname === link.href && (
                    <span className={styles.dropActiveDot} aria-hidden="true" />
                  )}
                </Link>
              </motion.div>
            ))}

            {/* Divider + hire CTA inside dropdown */}
            <div className={styles.dropDivider} />
            <Link to="/contact" className={styles.dropCta} role="menuitem">
              Hire Me →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
