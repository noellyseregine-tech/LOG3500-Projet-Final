import { useEffect, useState } from 'react';
import PulseDivider from '../components/PulseDivider.jsx';
import { taskBlocks, teamMembers } from '../data/team.js';

function formatNumber(value) {
  return new Intl.NumberFormat('fr-FR').format(value ?? 0);
}

async function fetchGitHubProfile(username) {
  const [profileResponse, reposResponse] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`),
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`)
  ]);

  if (!profileResponse.ok || !reposResponse.ok) {
    throw new Error('GitHub API unavailable');
  }

  const profile = await profileResponse.json();
  const repos = await reposResponse.json();
  return { profile, repos: Array.isArray(repos) ? repos : [] };
}

export default function Equipe() {
  const [githubData, setGithubData] = useState({});
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function loadProfiles() {
      try {
        const entries = await Promise.all(
          teamMembers.map(async (member) => [member.id, await fetchGitHubProfile(member.github)])
        );

        if (isMounted) {
          setGithubData(Object.fromEntries(entries));
          setStatus('ready');
        }
      } catch (err) {
        if (isMounted) setStatus('error');
      }
    }

    loadProfiles();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section className="page-section">
        <div className="container">
          <p className="eyebrow">Equipe</p>
          <h1>Presentation des membres</h1>
          <p className="hero-tagline">
            Le portfolio est structure comme une vitrine collective. La page ci-dessous
            presente le membre disponible, sa contribution technique et des donnees GitHub
            chargees depuis une API externe.
          </p>
        </div>
      </section>

      <PulseDivider />

      <section className="page-section">
        <div className="container team-layout">
          {teamMembers.map((member) => {
            const data = githubData[member.id];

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
                      Chargement des donnees GitHub...
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="form-status error" role="alert">
                      Impossible de charger GitHub pour le moment. Verifiez la connexion ou
                      configurez VITE_GITHUB_USER dans Railway.
                    </p>
                  )}

                  {status === 'ready' && data && (
                    <>
                      <div className="stats-grid" aria-label="Statistiques GitHub">
                        <div>
                          <span className="stat-value">
                            {formatNumber(data.profile.public_repos)}
                          </span>
                          <span className="stat-label">Depots publics</span>
                        </div>
                        <div>
                          <span className="stat-value">{formatNumber(data.profile.followers)}</span>
                          <span className="stat-label">Abonnes</span>
                        </div>
                        <div>
                          <span className="stat-value">
                            {formatNumber(data.profile.public_gists)}
                          </span>
                          <span className="stat-label">Gists</span>
                        </div>
                      </div>

                      <div className="repo-list">
                        {data.repos.map((repo) => (
                          <a href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer">
                            <strong>{repo.name}</strong>
                            <span>{repo.description || 'Depot GitHub sans description.'}</span>
                          </a>
                        ))}
                      </div>
                    </>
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
            <p className="eyebrow">GitHub Projects</p>
            <h2>Repartition technique</h2>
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
