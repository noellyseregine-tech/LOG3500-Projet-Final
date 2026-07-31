export const teamMembers = [
  {
    id: 'lyse-regine-noel',
    name: 'Lyse Regine Noel',
    role: 'Developpeuse web - DUT-TIC',
    photo: '/Lyse_Regine_Noel.png',
    email: 'isteah.lrnoel@gmail.com',
    github: import.meta.env.VITE_GITHUB_USER || 'octocat',
    bio:
      "Etudiante a l'ISTEAH, interessee par le developpement web, l'informatique appliquee et la creation de solutions numeriques utiles. Dans ce projet, elle couvre l'integration, les composants React, le serveur Express et la preparation du deploiement."
  }
];

export const taskBlocks = [
  {
    title: 'Integration semantique et accessibilite',
    owner: 'Lyse Regine Noel',
    items: [
      'Structure HTML5 des pages et composants',
      'CSS responsive avec Flexbox et Grid',
      'Contrastes, labels, attributs ARIA et focus visible',
      'Theme clair/sombre avec variables CSS'
    ]
  },
  {
    title: 'Architecture client React',
    owner: 'Lyse Regine Noel',
    items: [
      'Initialisation Vite',
      'Composants reutilisables',
      'React Router v6 pour /, /equipe, /projets et /contact',
      'Validation dynamique du formulaire'
    ]
  },
  {
    title: 'Serveur, API et DevOps',
    owner: 'Lyse Regine Noel',
    items: [
      'Serveur Node.js/Express',
      'Route POST /api/contact',
      'Persistance locale dans messages.json',
      'Scripts build/start compatibles Railway'
    ]
  }
];
