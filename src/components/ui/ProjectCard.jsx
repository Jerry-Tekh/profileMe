import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronDown } from 'react-icons/fi';
import { useTilt } from '../../hooks';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const tiltRef = useTilt(8);

  return (
    <motion.article
      ref={tiltRef}
      className={styles.card}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Hero image / gradient */}
      <div
        className={styles.image}
        style={{ background: project.gradient }}
        aria-hidden="true"
      >
        <div className={styles.imageOverlay} />
        <div className={styles.imageContent}>
          <span className={styles.category}>{project.category}</span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.top}>
          <div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.tagline}>{project.tagline}</p>
          </div>
          {project.featured && <span className={styles.featuredBadge}>Featured</span>}
        </div>

        <p className={styles.description}>{project.description}</p>

        {/* Metrics */}
        <div className={styles.metrics}>
          {project.metrics.map(m => (
            <span key={m} className={styles.metric}>{m}</span>
          ))}
        </div>

        {/* Tech stack */}
        <div className={styles.tech}>
          {project.tech.map(t => (
            <span key={t} className={styles.techChip}>{t}</span>
          ))}
        </div>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className={styles.details}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Challenge</span>
                <p className={styles.detailText}>{project.challenges}</p>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Solution</span>
                <p className={styles.detailText}>{project.solution}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className={styles.actions}>
          <div className={styles.links}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
              aria-label={`GitHub repository for ${project.title}`}
            >
              <FiGithub size={16} />
              <span>Code</span>
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.linkBtn} ${styles.primary}`}
              aria-label={`Live demo of ${project.title}`}
            >
              <FiExternalLink size={16} />
              <span>Live Demo</span>
            </a>
          </div>

          <button
            className={`${styles.expandBtn} ${expanded ? styles.expanded : ''}`}
            onClick={() => setExpanded(e => !e)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Show less' : 'Show more details'}
          >
            <FiChevronDown size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
