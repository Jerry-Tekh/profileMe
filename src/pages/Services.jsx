import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../data';
import SEO from '../components/seo/SEO';
import SectionHeader from '../components/ui/SectionHeader';
import CTASection from '../components/sections/CTASection';
import styles from './Services.module.css';

const process = [
  { step: '01', title: 'Discovery', desc: 'Deep dive into your goals, constraints, and success metrics. We align on vision before writing a single line of code.' },
  { step: '02', title: 'Architecture', desc: 'Design the system with scalability, maintainability, and performance in mind. Blueprint everything before building.' },
  { step: '03', title: 'Development', desc: 'Iterative, test-driven development with regular check-ins. Clean code, documented decisions, no surprises.' },
  { step: '04', title: 'Delivery', desc: 'Thorough testing, performance optimization, and smooth handoff. Support through launch and beyond.' },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Mobile App Services"
        path="/services"
        description="Mobile app development services from Kufree Ebebe, covering React Native apps, Expo builds, native integrations, performance optimization, and app release support."
        keywords={['mobile app development services', 'React Native services', 'Expo app development', 'mobile performance optimization']}
      />
      <section className={styles.page}>
        <div className={styles.inner}>
          <SectionHeader
            label="Services"
            title="What I can build for you"
            subtitle="From solo MVP to enterprise platform — I bring senior-level expertise to every engagement."
            center
          />

          <div className={styles.grid}>
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={styles.processSection}>
        <div className={styles.inner}>
          <SectionHeader
            label="How I work"
            title="My process"
            subtitle="A structured approach that minimises risk and maximises quality."
            center
          />
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <ProcessStep key={p.step} item={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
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
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className={styles.cardTop}>
        <span className={styles.icon}>{service.icon}</span>
        <h3 className={styles.title}>{service.title}</h3>
      </div>
      <p className={styles.description}>{service.description}</p>
      <ul className={styles.highlights}>
        {service.highlights.map(h => (
          <li key={h} className={styles.highlight}>
            <span aria-hidden="true">→</span> {h}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProcessStep({ item, index }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      className={styles.processStep}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <span className={styles.stepNum}>{item.step}</span>
      <h4 className={styles.stepTitle}>{item.title}</h4>
      <p className={styles.stepDesc}>{item.desc}</p>
    </motion.div>
  );
}
