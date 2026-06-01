import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data';
import SEO from '../components/seo/SEO';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  // Only mobile projects — remove "All" view
  const cats = [ { id: 'mobile', label: 'Mobile' } ];
  const [active, setActive] = useState('mobile');

  const filtered = projects.filter(p => p.category === 'mobile');

  return (
    <>
      <SEO
        title="Mobile Projects"
        path="/projects"
        description="Explore mobile app projects by Kufree Ebebe, including React Native, Expo, TypeScript, HealthKit, Google Fit, payments, and mobile analytics work."
        keywords={['mobile app projects', 'React Native projects', 'Expo projects', 'iOS Android portfolio']}
      />
      <section className={styles.page}>
        <div className={styles.inner}>
        <SectionHeader
          label="Portfolio"
          title="Mobile Projects"
          subtitle={`${projects.length} mobile applications and native integrations.`}
          center
        />

        {/* No filters — this page shows mobile apps only */}

        {/* Projects grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No projects in this category yet.</p>
          </div>
        )}
        </div>
      </section>
    </>
  );
}
