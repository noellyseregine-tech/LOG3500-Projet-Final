import { useState } from 'react';
import PulseDivider from '../components/PulseDivider.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INITIAL_FIELDS = { nom: '', email: '', message: '' };

function validateFields(fields) {
  const errors = {};

  if (!fields.nom.trim()) {
    errors.nom = 'Le nom complet est requis.';
  }

  if (!fields.email.trim()) {
    errors.email = "L'adresse email est requise.";
  } else if (!EMAIL_REGEX.test(fields.email.trim())) {
    errors.email = "Le format de l'adresse email est invalide.";
  }

  if (!fields.message.trim()) {
    errors.message = 'Le message est requis.';
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caracteres.';
  }

  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function handleChange(event) {
    const { name, value } = event.target;
    const nextFields = { ...fields, [name]: value };
    setFields(nextFields);

    if (errors[name]) {
      setErrors(validateFields(nextFields));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateFields(fields);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: fields.nom.trim(),
          email: fields.email.trim(),
          message: fields.message.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Contact API rejected the message');
      }

      setFields(INITIAL_FIELDS);
      setErrors({});
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <section className="page-section">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Envoyer un message</h1>
          <p className="hero-tagline">
            Le formulaire est valide cote client, transmis en JSON a Express, puis
            enregistre dans le fichier local messages.json.
          </p>
        </div>

        <PulseDivider />

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="nom">Nom complet</label>
            <input
              id="nom"
              name="nom"
              type="text"
              autoComplete="name"
              value={fields.nom}
              onChange={handleChange}
              aria-invalid={Boolean(errors.nom)}
              aria-describedby={errors.nom ? 'erreur-nom' : undefined}
            />
            {errors.nom && (
              <span className="error-msg" id="erreur-nom">
                {errors.nom}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="email">Adresse email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={fields.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'erreur-email' : undefined}
            />
            {errors.email && (
              <span className="error-msg" id="erreur-email">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={fields.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'erreur-message' : undefined}
            />
            {errors.message && (
              <span className="error-msg" id="erreur-message">
                {errors.message}
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className="form-status success" role="status">
              Message envoye avec succes. Merci pour votre prise de contact.
            </p>
          )}

          {status === 'error' && (
            <p className="form-status error" role="alert">
              Connexion impossible ou erreur serveur. Veuillez reessayer dans un instant.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
