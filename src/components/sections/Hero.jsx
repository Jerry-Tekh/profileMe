import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { FiArrowRight, FiDownload, FiGithub } from 'react-icons/fi';
import { personal } from '../../data';
import styles from './Hero.module.css';

function FloatingBlob({ x, y, color, size, delay }) {
  return (
    <motion.div
      className={styles.blob}
      style={{ left: x, top: y, width: size, height: size, background: color }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [-8, 8]), { stiffness: 50, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), { stiffness: 50, damping: 20 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = (e) => {
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };
    el.addEventListener('mousemove', update);
    return () => el.removeEventListener('mousemove', update);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section className={styles.hero} ref={containerRef} aria-label="Hero section">
     

      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Availability badge */}
          <motion.div variants={itemVariants} className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Available for new projects</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1 variants={itemVariants} className={styles.heading}>
            <span className={styles.line}>Mobile Application</span>
            <span className={`${styles.line} ${styles.accent}`}>Developer</span>
            <span className={styles.line}>iOS & Android specialist.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className={styles.description}>
            {personal.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className={styles.ctas}>
            <Link to="/projects" className={styles.primaryBtn}>
              <span>View Projects</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
            <a href={personal.resumeUrl} download className={styles.secondaryBtn}>
              <FiDownload aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} aria-label="GitHub profile">
              <FiGithub size={20} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className={styles.stats}>
            {[
              { value: '7+', label: 'Years Mobile Dev' },
              { value: '30+', label: 'Mobile Projects' },
              { value: '4.7★', label: 'Avg Store Rating' },
            ].map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Developer image */}
        <motion.div
          className={styles.visualWrapper}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        >
          <div className={styles.visual}>
            <img
              className={styles.developerImage}
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
              alt="Developer working on a laptop"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
