import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiCalendar, FiChevronDown } from 'react-icons/fi';
import { experience } from '../data';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './Experience.module.css';

export default function Experience() {
  const [open, setOpen] = useState(experience[0].id);

  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <SectionHeader
          label="Career"
          title="Mobile Experience"
          subtitle="7+ years building mobile applications and platform integrations."
        />

        <div className={styles.timeline}>
          {experience.map((job, i) => (
            <ExperienceItem
              key={job.id}
              job={job}
              index={i}
              isOpen={open === job.id}
              onToggle={() => setOpen(o => o === job.id ? null : job.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ job, index, isOpen, onToggle }) {
  return (
    <motion.div
      className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <div className={styles.connector} aria-hidden="true">
        <div className={styles.dot} />
        {index < experience.length - 1 && <div className={styles.line} />}
      </div>

      <div className={styles.card}>
        <button
          className={styles.header}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${job.role} at ${job.company}`}
        >
          <div className={styles.headerLeft}>
            <div className={styles.companyBadge}>{job.company[0]}</div>
            <div>
              <h3 className={styles.role}>{job.role}</h3>
              <p className={styles.company}>{job.company}</p>
            </div>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.meta}><FiCalendar size={13} />{job.period}</span>
            <span className={styles.meta}><FiMapPin size={13} />{job.location}</span>
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className={styles.chevron}
              aria-hidden="true"
            >
              <FiChevronDown size={18} />
            </motion.span>
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={styles.body}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className={styles.bodyInner}>
                <p className={styles.description}>{job.description}</p>

                <div className={styles.achievements}>
                  <h4 className={styles.achievementsTitle}>Key Achievements</h4>
                  <ul>
                    {job.achievements.map(a => (
                      <li key={a} className={styles.achievement}>
                        <span className={styles.bullet} aria-hidden="true">▸</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.tech}>
                  {job.tech.map(t => (
                    <span key={t} className={styles.techChip}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
