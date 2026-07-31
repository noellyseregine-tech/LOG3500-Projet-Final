export const teamMembers = [
  {
    id: 'lyse-regine-noel',
    name: 'Lyse Régine Noel',
    role: 'Développeuse web - DUT-TIC',
    photo: '/Lyse_Regine_Noel.png',
    email: 'isteah.lrnoel@gmail.com',
    github: import.meta.env.VITE_GITHUB_USER || 'noellyseregine-tech',
    bio:
      "Étudiante à l'ISTEAH, intéressée par le développement web, l'informatique appliquée et la création de solutions numériques utiles. Dans ce projet, elle couvre l'intégration, les composants React, le serveur Express et la préparation du déploiement."
  }
];

export const taskBlocks = [
  {
    title: 'Intégration sémantique et accessibilité',
    owner: 'Lyse Régine Noel',
    items: [
      'Structure HTML5 des pages et composants',
      'CSS responsive avec Flexbox et Grid',
      'Contrastes, labels, attributs ARIA et focus visible',
      'Thème clair/sombre avec variables CSS'
    ]
  },
  {
    title: 'Architecture client React',
    owner: 'Lyse Régine Noel',
    items: [
      'Initialisation Vite',
      'Composants réutilisables',
      'React Router v6 pour /, /equipe, /projets et /contact',
      'Validation dynamique du formulaire'
    ]
  },
  {
    title: 'Serveur, API et DevOps',
    owner: 'Lyse Régine Noel',
    items: [
      'Serveur Node.js/Express',
      'Route POST /api/contact',
      'Persistance locale dans messages.json',
      'Scripts build/start compatibles Railway'
    ]
  }
];
