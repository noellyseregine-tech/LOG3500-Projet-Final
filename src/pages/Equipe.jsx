import { useEffect, useState } from 'react';
import PulseDivider from '../components/PulseDivider.jsx';
import { taskBlocks, teamMembers } from '../data/team.js';

const FEATURED_REPOS = new Set([
  'LOG3500_Devoir1_reproduire_site_web',
  'LOG3500_Devoir2_E26'
]);

async function fetchGitHubRepos(username) {
  const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`);

  if (!response.ok) {
    throw new Error('GitHub API unavailable');
  }

  const repos = await response.json();
  return Array.isArray(repos) ? repos.filter((repo) => FEATURED_REPOS.has(repo.name)) : [];
}

export default function Equipe() {
  const [reposByMember, setReposByMember] = useState({});
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function loadRepos() {
      try {
        const entries = await Promise.all(
          teamMembers.map(async (member) => [member.id, await fetchGitHubRepos(member.github)])
        );

        if (isMounted) {
          setReposByMember(Object.fromEntries(entries));
          setStatus('ready');
        }
      } catch (err) {
        if (isMounted) setStatus('error');
      }
    }

    loadRepos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section className="page-section">
        <div className="container">
          <p className="eyebrow">Équipe</p>
          <h1>Présentation des membres</h1>
          <p className="hero-tagline">
            Le portfolio est structuré comme une vitrine collective. La page ci-dessous
            présente le membre disponible, sa contribution technique et des dépôts GitHub
            pertinents chargés depuis une API externe.
          </p>
        </div>
      </section>

      <PulseDivider />

      <section className="page-section">
        <div className="container team-layout">
          {teamMembers.map((member) => {
            const repos = reposByMember[member.id] || [];

            return (
              <article className="profile-card" key={member.id}>
                <img src={member.photo} alt={`Portrait de ${member.name}`} />
                <div>
                  <p className="eyebrow">{member.role}</p>
                  <h2>{member.name}</h2>
                  <p>{member.bio}</p>
                  <p>
                    <a href={`mailto:${member.email}`}>{member.email}</a>
                  </p>

                  {status === 'loading' && (
                    <p className="loading-indicator" role="status">
                      Chargement des dépôts GitHub...
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="form-status error" role="alert">
                      Impossible de charger GitHub pour le moment. Vérifiez la connexion ou
                      configurez VITE_GITHUB_USER dans Railway.
                    </p>
                  )}

                  {status === 'ready' && (
                    <div className="repo-list" aria-label="Dépôts GitHub liés aux devoirs">
                      {repos.length > 0 ? (
                        repos.map((repo) => (
                          <a href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer">
                            <strong>{repo.name}</strong>
                            <span>{repo.description || 'Dépôt GitHub lié au portfolio.'}</span>
                          </a>
                        ))
                      ) : (
                        <p className="loading-indicator">
                          Les dépôts du devoir 1 et du devoir 2 seront affichés ici dès que
                          l'API GitHub les retourne.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="page-section muted-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Répartition</p>
            <h2>Responsabilités techniques</h2>
          </div>
          <div className="grid-cards">
            {taskBlocks.map((block) => (
              <article className="card" key={block.title}>
                <h3>{block.title}</h3>
                <p className="meta">{block.owner}</p>
                <ul className="clean-list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
