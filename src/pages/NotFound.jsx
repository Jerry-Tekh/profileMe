import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        path="/404"
        description="The requested page could not be found on Kufree Ebebe's mobile application developer portfolio."
      />
      <div className={styles.page}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.code} aria-hidden="true">404</span>
          <h1 className={styles.title}>Page not found</h1>
          <p className={styles.desc}>
            This page doesn't exist or has been moved. Let's get you back on track.
          </p>
          <Link to="/" className={styles.btn}>Go back home</Link>
        </motion.div>
      </div>
    </>
  );
}
