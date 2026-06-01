import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import styles from './ServicesSection.module.css';

export default function ServicesSection() {
  return (
    <section className={styles.section} aria-label="Services">
      <div className={styles.inner}>
        <SectionHeader
          label="Services"
          title="Mobile App Services"
          subtitle="End-to-end mobile development: from MVP to App Store releases."
          center
        />

        <div className={styles.grid}>
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <span className={styles.icon} aria-hidden="true">{service.icon}</span>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.description}>{service.description}</p>
      <ul className={styles.highlights}>
        {service.highlights.map(h => (
          <li key={h} className={styles.highlight}>
            <span aria-hidden="true">→</span>
            {h}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
