import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiLayers, FiZap, FiHeart } from 'react-icons/fi';
import { timeline } from '../data';
import Hero from '../components/sections/Hero';
import SkillsMarquee from '../components/sections/SkillsMarquee';
import Testimonials from '../components/sections/Testimonials';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import ServicesSection from '../components/sections/ServicesSection';
import CTASection from '../components/sections/CTASection';
import SEO from '../components/seo/SEO';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './Home.module.css';

const philosophies = [
  {
    icon: <FiCode size={22} />,
    title: 'Engineering Excellence',
    body: 'I believe in writing code that is not just functional, but maintainable, scalable, and a pleasure to read. Clean architecture is not optional — it compounds over time.',
  },
  {
    icon: <FiLayers size={22} />,
    title: 'Systems Thinking',
    body: 'Every feature exists within a larger system. I design solutions that account for edge cases, failure modes, and future growth — not just the happy path.',
  },
  {
    icon: <FiZap size={22} />,
    title: 'Performance Obsession',
    body: 'Speed is a feature. Every millisecond matters to users and to business outcomes. I optimize relentlessly, measuring before and after every change.',
  },
  {
    icon: <FiHeart size={22} />,
    title: 'UX-First Development',
    body: 'The best code is invisible. I build with the end user in mind, ensuring that technical decisions translate into experiences that feel effortless and delightful.',
  },
];

function PhiloCard({ item, index }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      className={styles.philoCard}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <div className={styles.philoIcon}>{item.icon}</div>
      <h3 className={styles.philoTitle}>{item.title}</h3>
      <p className={styles.philoBody}>{item.body}</p>
    </motion.div>
  );
}

function TimelineItem({ item, index }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      ref={ref}
      className={`${styles.timelineItem} ${isLeft ? styles.left : styles.right}`}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      role="listitem"
    >
      <div className={styles.timelineDot} aria-hidden="true" />
      <div className={styles.timelineCard}>
        <span className={styles.timelineYear}>{item.year}</span>
        <p className={styles.timelineEvent}>{item.event}</p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <>
      <SEO
        title="Mobile Application Developer"
        path="/"
        description="Kufree Ebebe builds mobile-first applications with React Native, Expo, TypeScript, native integrations, smooth UX, and production-ready App Store releases."
        keywords={['Kufree Ebebe portfolio', 'mobile app developer portfolio', 'React Native portfolio']}
      />
      <Hero />
      <SkillsMarquee />

      {/* Philosophy */}
      <section className={styles.philosophy}>
        <div className={styles.inner}>
          <SectionHeader
            label="Philosophy"
            title="How I think about engineering"
            subtitle="Principles that guide every technical decision I make."
            center
          />
          <div className={styles.philoGrid}>
            {philosophies.map((p, i) => (
              <PhiloCard key={p.title} item={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.inner}>
          <SectionHeader
            label="Journey"
            title="My story so far"
            subtitle="Key moments that shaped the engineer I am today."
            center
          />
          <div className={styles.timeline} role="list">
            {timeline.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <FeaturedProjects />
      <ServicesSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
