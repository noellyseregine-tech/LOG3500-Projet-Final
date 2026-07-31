export const projects = [
  {
    id: 'devoir-1-inscription',
    title: "Devoir 1 - Page d'inscription responsive",
    category: 'HTML/CSS',
    period: 'Devoir 1',
    summary:
      "Reproduction d'une interface d'inscription a deux colonnes avec formulaire, image illustrative, champs stylises et validation W3C.",
    description:
      "Ce premier devoir montre la maitrise des bases de l'integration web : structure HTML propre, mise en page responsive avec Flexbox/Grid, formulaire accessible et CSS organise. L'objectif etait de reproduire fidelement une maquette de page d'inscription tout en gardant une adaptation correcte sur mobile.",
    skills: ['HTML5', 'CSS3', 'Responsive design', 'W3C', 'Accessibilite'],
    deliverables: ['Devoir_Log3500.docx', 'Depot GitHub du devoir', 'Rapport W3C initial et final']
  },
  {
    id: 'devoir-2-atlas',
    title: 'Devoir 2 - Atlas mondial interactif',
    category: 'JavaScript/API',
    period: 'Devoir 2',
    summary:
      "Application HTML/CSS/JS connectee a REST Countries API, avec chargement, gestion d'erreurs, carte pays et protection contre innerHTML.",
    description:
      "Le devoir 2 ajoute une logique metier asynchrone : l'utilisateur recherche un pays, l'application interroge REST Countries API avec fetch et async/await, affiche un indicateur de chargement, puis genere une carte d'identite visuelle du pays. Le projet met l'accent sur la validation accessible et la securite DOM.",
    skills: ['JavaScript', 'fetch API', 'async/await', 'REST Countries', 'ARIA'],
    deliverables: ['LOG3500_Devoir 2.pdf', 'Depot GitHub public', 'Captures de validation W3C']
  },
  {
    id: 'portfolio-react-express',
    title: 'Projet de session - Portfolio professionnel collectif',
    category: 'React/Express',
    period: 'Projet final',
    summary:
      "SPA React/Vite avec routage client, Context API, API GitHub, serveur Express et formulaire persiste dans messages.json.",
    description:
      "Ce projet rassemble les acquis des devoirs precedents dans une application monopage moderne. Il presente l'equipe, les competences, les realisations, consomme une API GitHub externe et transmet le formulaire de contact a un serveur Express pret pour Railway.",
    skills: ['React', 'Vite', 'React Router v6', 'Context API', 'Express', 'Railway'],
    deliverables: ['Application SPA', 'server.js', 'messages.json', 'README.md']
  }
];

export const projectCategories = ['Tous', ...Array.from(new Set(projects.map((project) => project.category)))];
