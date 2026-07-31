import { Link, useParams } from 'react-router-dom';
import PulseDivider from '../components/PulseDivider.jsx';
import { projects } from '../data/projects.js';

export default function ProjetDetail() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <section className="container page-section">
        <p className="eyebrow">Projet</p>
        <h1>Projet introuvable</h1>
        <p>Le projet demandé n'existe pas dans la galerie.</p>
        <Link className="btn" to="/projets">
          Retour aux projets
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container detail-layout">
        <div>
          <p className="eyebrow">{project.period}</p>
          <h1>{project.title}</h1>
          <p className="hero-tagline">{project.description}</p>
          <div className="hero-cta">
            <Link className="btn" to="/projets">
              Retour aux projets
            </Link>
            {project.repoUrl && (
              <a className="btn btn-primary" href={project.repoUrl} target="_blank" rel="noreferrer">
                Ouvrir le dépôt GitHub
              </a>
            )}
          </div>
        </div>

        <PulseDivider />

        <div className="detail-grid">
          <article className="card">
            <h2>Compétences validées</h2>
            <div className="project-tags">
              {project.skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="card">
            <h2>Livrables</h2>
            <ul className="clean-list">
              {project.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
