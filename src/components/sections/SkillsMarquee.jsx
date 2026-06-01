import { useRef } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { skills } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import styles from './SkillsMarquee.module.css';

// Build skill list defensively from the (refocused) skills object
const allSkills = [
  ...(skills.mobile || []).map(s => ({ name: s, cat: 'Mobile' })),
  ...(skills.native || []).map(s => ({ name: s, cat: 'Native' })),
  ...(skills.tooling || []).map(s => ({ name: s, cat: 'Tools' })),
  ...(skills.testing || []).map(s => ({ name: s, cat: 'Testing' })),
];

const catColors = {
  Mobile: '#f093fb',
  Native: '#4facfe',
  Tools: '#ffd700',
  Testing: '#43e97b',
};

function MarqueeTrack({ items, reverse = false, speed = 40 }) {
  const doubled = [...items, ...items];

  return (
    <div className={styles.track} aria-hidden="true">
      <motion.div
        className={styles.list}
        animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        onHoverStart={e => e.target.closest('[data-pause]')?.style.setProperty('animation-play-state', 'paused')}
        data-pause
      >
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className={styles.chip}>
            <span
              className={styles.dot}
              style={{ background: catColors[skill.cat] }}
            />
            {skill.name}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function SkillsMarquee() {
  const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 2));
  const row2 = allSkills.slice(Math.ceil(allSkills.length / 2));

  return (
    <section className={styles.section} aria-label="Skills">
      <div className={styles.header}>
        <SectionHeader
          label="Tech Stack"
          title="Skills & Technologies"
          subtitle="A curated toolkit built over 7+ years of shipping production software."
          center
        />
      </div>

      <div className={styles.marqueeWrapper}>
        <div className={styles.fade} />
        <div className={styles.fadeRight} />
        <MarqueeTrack items={row1} speed={45} />
        <MarqueeTrack items={row2} reverse speed={38} />
      </div>

      {/* Category legend */}
      <div className={styles.legend}>
        {Object.entries(catColors).map(([cat, color]) => (
          <div key={cat} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: color }} />
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
}
