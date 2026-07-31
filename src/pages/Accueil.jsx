import { Link } from 'react-router-dom';
import PulseDivider from '../components/PulseDivider.jsx';
import { projects } from '../data/projects.js';
import { taskBlocks } from '../data/team.js';

const competences = [
  {
    title: 'Frontend sémantique',
    text: 'HTML5, CSS pur, responsive design, accessibilité, composants réutilisables.'
  },
  {
    title: 'Logique JavaScript',
    text: 'Validation dynamique, fetch API, async/await, gestion claire des erreurs réseau.'
  },
  {
    title: 'Architecture full stack',
    text: 'React Router v6, Context API, serveur Express, persistance JSON et déploiement Railway.'
  }
];

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Portfolio professionnel collectif</p>
            <h1>Lyse Régine Noel</h1>
            <p className="hero-tagline">
              Une application SPA React qui présente les compétences, les devoirs réalisés et
              une passerelle de contact asynchrone servie par Express.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary" to="/projets">
                Explorer les projets
              </Link>
              <Link className="btn" to="/equipe">
                Voir l'équipe
              </Link>
            </div>
          </div>

          <figure className="hero-photo">
            <img src="/Lyse_Regine_Noel.png" alt="Portrait de Lyse Régine Noel" />
            <figcaption>Développement web, intégration et logique full stack.</figcaption>
          </figure>
        </div>
      </section>

      <PulseDivider />

      <section className="page-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Objectifs techniques</p>
            <h2>Une vitrine construite pour la présentation du projet LOG3500</h2>
            <p>
              Le projet réunit les exigences du cours : composants React, routage client,
              préférences globales, consommation d'une API GitHub et serveur Express.
            </p>
          </div>

          <div className="grid-cards">
            {competences.map((competence) => (
              <article className="card" key={competence.title}>
                <h3>{competence.title}</h3>
                <p>{competence.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section muted-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Répartition</p>
            <h2>Blocs de travail couverts</h2>
          </div>

          <div className="grid-cards">
            {taskBlocks.map((block) => (
              <article className="card" key={block.title}>
                <h3>{block.title}</h3>
                <p className="meta">Responsable : {block.owner}</p>
                <ul className="clean-list">
                  {block.items.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-section">
          <div>
            <p className="eyebrow">Devoirs inclus</p>
            <h2>Des bases HTML/CSS jusqu'à la SPA full stack</h2>
          </div>
          <div className="timeline">
            {projects.map((project) => (
              <Link className="timeline-item" to={`/projets/${project.id}`} key={project.id}>
                <span>{project.period}</span>
                <strong>{project.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
