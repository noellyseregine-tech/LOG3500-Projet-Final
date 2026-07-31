import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const MESSAGES_FILE = path.join(__dirname, 'messages.json');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const app = express();

app.use(express.json());
app.use(express.static(DIST_DIR));

async function lireMessages() {
  try {
    const contenu = await fs.readFile(MESSAGES_FILE, 'utf-8');
    const messages = JSON.parse(contenu);
    return Array.isArray(messages) ? messages : [];
  } catch (err) {
    return [];
  }
}

async function ecrireMessages(messages) {
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');
}

app.post('/api/contact', async (req, res) => {
  const { nom, email, message } = req.body ?? {};

  if (!nom || typeof nom !== 'string' || !nom.trim()) {
    return res.status(400).json({ erreur: 'Le champ nom est requis.' });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ erreur: "Le format de l'email est invalide." });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return res.status(400).json({ erreur: 'Le message est trop court (10 caractères min.).' });
  }

  const nouveauMessage = {
    id: Date.now().toString(36),
    nom: nom.trim(),
    email: email.trim(),
    message: message.trim(),
    recuLe: new Date().toISOString()
  };

  try {
    const messages = await lireMessages();
    messages.push(nouveauMessage);
    await ecrireMessages(messages);
    return res.status(201).json({ succes: true, message: 'Message enregistré.' });
  } catch (err) {
    console.error("Erreur d'écriture des messages :", err);
    return res.status(500).json({ erreur: "Erreur serveur lors de l'enregistrement." });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
