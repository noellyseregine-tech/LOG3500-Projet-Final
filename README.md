# Portfolio professionnel collectif - Lyse Régine Noel

Application web monopage réalisée avec React, Vite, React Router v6 et un serveur
Node.js/Express. Elle présente l'équipe, les compétences, les devoirs 1 et 2, une
galerie de projets filtrable, une API GitHub externe et un formulaire de contact
asynchrone.

## Fonctionnalités

- Navigation client sans rechargement : `/`, `/equipe`, `/projets`, `/projets/:id`, `/contact`.
- Context API pour les préférences globales : thème clair/sombre et langue d'interface.
- Composants React modulaires : Header, Footer, MainLayout, cartes, pages et détails.
- CSS pur responsive avec Flexbox, Grid, variables CSS et media queries.
- Accessibilité : structure sémantique, labels, `aria-invalid`, `aria-describedby`, focus visible.
- API externe GitHub : chargement des dépôts publics liés aux devoirs.
- Serveur Express : fichiers statiques Vite + route `POST /api/contact`.
- Persistance des messages dans `messages.json`.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Ouvrir l'URL affichée par Vite, généralement `http://localhost:5173`.

## Build et lancement production local

```bash
npm run build
npm start
```

Le serveur Express sert le dossier `dist` sur `http://localhost:3000`, ou sur le
port fourni par `process.env.PORT`.

## Configuration GitHub API

Par défaut, la page équipe utilise le compte GitHub `noellyseregine-tech`.
Pour utiliser un autre compte, créer une variable d'environnement :

```bash
VITE_GITHUB_USER=votre-pseudo-github
```

Sur Railway, ajouter cette variable dans l'onglet Variables du service.

## Dépôts des devoirs

- Devoir 1 : https://github.com/noellyseregine-tech/LOG3500_Devoir1_reproduire_site_web
- Devoir 2 : https://github.com/noellyseregine-tech/LOG3500_Devoir2_E26

## Structure

```text
portfolio/
├── server.js
├── messages.json
├── index.html
├── package.json
├── public/
│   └── Lyse_Regine_Noel.png
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    ├── context/
    ├── data/
    └── pages/
```

## Déploiement Railway

1. Créer un dépôt GitHub public et pousser le projet.
2. Connecter le dépôt dans Railway avec "Deploy from GitHub repo".
3. Railway exécute `npm run build`, puis `npm start`.
4. Le serveur lit automatiquement le port dynamique avec `process.env.PORT`.
5. Chaque push sur `main` déclenche un nouveau déploiement.

## Vérification

Commandes locales conseillées avant la remise :

```bash
npm run build
npm start
```

Valider aussi les fichiers finaux avec les validateurs W3C demandés dans
l'énoncé : HTML Validator et CSS Validator.
