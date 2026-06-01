import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { useScrollProgress } from '../../hooks';
import styles from './Layout.module.css';

export default function Layout() {
  const location = useLocation();
  const progress = useScrollProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className={styles.layout}>
      <motion.div
        className={styles.progressBar}
        style={{ scaleX: progress, transformOrigin: 'left' }}
        aria-hidden="true"
      />
      <Navbar />
      <main className={styles.main} id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
