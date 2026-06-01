import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { testimonials } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next) => {
    setDir(next > active ? 1 : -1);
    setActive(next);
  };

  const prev = () => go(active === 0 ? testimonials.length - 1 : active - 1);
  const next = () => go(active === testimonials.length - 1 ? 0 : active + 1);

  const t = testimonials[active];

  return (
    <section className={styles.section} aria-label="Testimonials">
      <div className={styles.inner}>
        <SectionHeader
          label="Testimonials"
          title="What clients say"
          subtitle="Trusted by founders, engineers, and product teams worldwide."
          center
        />

        <div className={styles.carousel}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              className={styles.card}
              custom={dir}
              initial={{ opacity: 0, x: dir * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -80 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className={styles.quote}>
                <span className={styles.quoteIcon} aria-hidden="true">"</span>
                <p>{t.quote}</p>
              </div>

              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.gradient }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
                <div className={styles.stars} aria-label={`${t.rating} stars`}>
                  {'★'.repeat(t.rating)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          <div className={styles.nav}>
            <button onClick={prev} className={styles.navBtn} aria-label="Previous testimonial">
              <FiChevronLeft size={20} />
            </button>
            <div className={styles.dots} role="tablist" aria-label="Testimonial indicators">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => go(i)}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className={styles.navBtn} aria-label="Next testimonial">
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
