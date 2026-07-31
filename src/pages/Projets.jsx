import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PulseDivider from '../components/PulseDivider.jsx';
import { projectCategories, projects } from '../data/projects.js';

export default function Projets() {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Tous') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow">Réalisations</p>
        <h1>Galerie de projets</h1>
        <p className="hero-tagline">
          Les devoirs 1 et 2 sont intégrés comme jalons techniques, puis prolongés par
          le portfolio React/Express du projet final.
        </p>

        <PulseDivider />

        <div className="filter-bar" role="group" aria-label="Filtrer les projets par catégorie">
          {projectCategories.map((category) => (
            <button
              type="button"
              className="filter-chip"
              aria-pressed={activeFilter === category}
              onClick={() => setActiveFilter(category)}
              key={category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid-cards project-grid">
          {filteredProjects.map((project) => (
            <article className="card project-card" key={project.id}>
              <p className="meta">{project.period}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <div className="project-tags" aria-label="Technologies">
                {project.skills.slice(0, 4).map((skill) => (
                  <span className="tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                <Link className="text-link" to={`/projets/${project.id}`}>
                  Voir le détail
                </Link>
                {project.repoUrl && (
                  <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                    Dépôt GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
