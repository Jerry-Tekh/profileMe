import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { projects } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../ui/ProjectCard';
import styles from './FeaturedProjects.module.css';

export default function FeaturedProjects() {
  const featured = projects.filter(p => p.featured).slice(0, 3);

  return (
    <section className={styles.section} aria-label="Featured Projects">
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <SectionHeader
            label="Portfolio"
            title="Featured Mobile Apps"
            subtitle="Selected mobile apps and platform integrations built for real users."
          />
          <Link to="/projects" className={styles.viewAll}>
            <span>View All</span>
            <FiArrowRight size={16} />
          </Link>
        </div>

        <div className={styles.grid}>
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
