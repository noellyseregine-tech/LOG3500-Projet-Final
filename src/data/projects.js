export const projects = [
  {
    id: 'devoir-1-inscription',
    title: "Devoir 1 - Page d'inscription responsive",
    category: 'HTML/CSS',
    period: 'Devoir 1',
    repoUrl: 'https://github.com/noellyseregine-tech/LOG3500_Devoir1_reproduire_site_web',
    summary:
      "Reproduction d'une interface d'inscription à deux colonnes avec formulaire, image illustrative, champs stylisés et validation W3C.",
    description:
      "Ce premier devoir montre la maîtrise des bases de l'intégration web : structure HTML propre, mise en page responsive avec Flexbox/Grid, formulaire accessible et CSS organisé. L'objectif était de reproduire fidèlement une maquette de page d'inscription tout en gardant une adaptation correcte sur mobile.",
    skills: ['HTML5', 'CSS3', 'Responsive design', 'W3C', 'Accessibilité'],
    deliverables: ['Devoir_Log3500.docx', 'Dépôt GitHub du devoir', 'Rapport W3C initial et final']
  },
  {
    id: 'devoir-2-atlas',
    title: 'Devoir 2 - Atlas mondial interactif',
    category: 'JavaScript/API',
    period: 'Devoir 2',
    repoUrl: 'https://github.com/noellyseregine-tech/LOG3500_Devoir2_E26',
    summary:
      "Application HTML/CSS/JS connectée à REST Countries API, avec chargement, gestion d'erreurs, carte pays et protection contre innerHTML.",
    description:
      "Le devoir 2 ajoute une logique métier asynchrone : l'utilisateur recherche un pays, l'application interroge REST Countries API avec fetch et async/await, affiche un indicateur de chargement, puis génère une carte d'identité visuelle du pays. Le projet met l'accent sur la validation accessible et la sécurité DOM.",
    skills: ['JavaScript', 'fetch API', 'async/await', 'REST Countries', 'ARIA'],
    deliverables: ['LOG3500_Devoir 2.pdf', 'Dépôt GitHub public', 'Captures de validation W3C']
  },
  {
    id: 'portfolio-react-express',
    title: 'Projet de session - Portfolio professionnel collectif',
    category: 'React/Express',
    period: 'Projet final',
    repoUrl: '',
    summary:
      'SPA React/Vite avec routage client, Context API, API GitHub, serveur Express et formulaire persisté dans messages.json.',
    description:
      "Ce projet rassemble les acquis des devoirs précédents dans une application monopage moderne. Il présente l'équipe, les compétences, les réalisations, consomme une API GitHub externe et transmet le formulaire de contact à un serveur Express prêt pour Railway.",
    skills: ['React', 'Vite', 'React Router v6', 'Context API', 'Express', 'Railway'],
    deliverables: ['Application SPA', 'server.js', 'messages.json', 'README.md']
  }
];

export const projectCategories = ['Tous', ...Array.from(new Set(projects.map((project) => project.category)))];
