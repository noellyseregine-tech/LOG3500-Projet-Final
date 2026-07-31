# Portfolio professionnel collectif - Lyse Regine Noel

Application web monopage realisee avec React, Vite, React Router v6 et un serveur
Node.js/Express. Elle presente l'equipe, les competences, les devoirs 1 et 2, une
galerie de projets filtrable, une API GitHub externe et un formulaire de contact
asynchrone.

## Fonctionnalites

- Navigation client sans rechargement : `/`, `/equipe`, `/projets`, `/projets/:id`, `/contact`.
- Context API pour les preferences globales : theme clair/sombre et langue d'interface.
- Composants React modulaires : Header, Footer, MainLayout, cartes, pages et details.
- CSS pur responsive avec Flexbox, Grid, variables CSS et media queries.
- Accessibilite : structure semantique, labels, `aria-invalid`, `aria-describedby`, focus visible.
- API externe GitHub : chargement du profil et des depots publics.
- Serveur Express : fichiers statiques Vite + route `POST /api/contact`.
- Persistance des messages dans `messages.json`.

## Installation

```bash
npm install
```

## Developpement

```bash
npm run dev
```

Ouvrir l'URL affichee par Vite, generalement `http://localhost:5173`.

## Build et lancement production local

```bash
npm run build
npm start
```

Le serveur Express sert le dossier `dist` sur `http://localhost:3000`, ou sur le
port fourni par `process.env.PORT`.

## Configuration GitHub API

Par defaut, la page equipe utilise le compte public `octocat` comme profil de
demonstration. Pour utiliser le compte GitHub reel de Lyse, creer une variable
d'environnement :

```bash
VITE_GITHUB_USER=votre-pseudo-github
```

Sur Railway, ajouter cette variable dans l'onglet Variables du service.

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

## Deploiement Railway

1. Creer un depot GitHub public et pousser le projet.
2. Connecter le depot dans Railway avec "Deploy from GitHub repo".
3. Railway execute `npm run build`, puis `npm start`.
4. Le serveur lit automatiquement le port dynamique avec `process.env.PORT`.
5. Chaque push sur `main` declenche un nouveau deploiement.

## Verification

Commandes locales conseillees avant la remise :

```bash
npm run build
npm start
```

Valider aussi les fichiers finaux avec les validateurs W3C demandes dans
l'enonce : HTML Validator et CSS Validator.
