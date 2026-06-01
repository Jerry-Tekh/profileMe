import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import styles from './CTASection.module.css';

export default function CTASection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className={styles.section} ref={ref} aria-label="Call to action">
      <div className={styles.inner}>
        <div className={styles.bg} aria-hidden="true">
          <div className={styles.blob1} />
          <div className={styles.blob2} />
        </div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className={styles.label}>Let's work together</span>
          <h2 className={styles.title}>
            Have a project in mind?<br />Let's build something great.
          </h2>
          <p className={styles.description}>
            I'm currently available for freelance projects, full-time roles, and long-term collaborations.
          </p>
          <div className={styles.actions}>
            <Link to="/contact" className={styles.primaryBtn}>
              <FiMail size={18} />
              <span>Get in Touch</span>
              <FiArrowRight size={16} />
            </Link>
            <Link to="/projects" className={styles.secondaryBtn}>
              View My Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
