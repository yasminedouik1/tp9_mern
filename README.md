# Polytech MERN + Gemini

Application MERN (React + Redux Toolkit, Express, JWT) avec assistant
Google Gemini isolé côté serveur (pattern BFF).

## URLs en production

| Service | URL |
|---------|-----|
| Front-end (Vercel) | https://tp9-mern.vercel.app |
| API (Render) | https://tp9-mern.onrender.com |
| Sonde de santé | https://tp9-mern.onrender.com/api/health |

> L'API est hébergée sur le plan gratuit de Render : le premier appel
> après inactivité peut prendre 30 à 60 secondes.

## Architecture

- **Vercel** : bundle statique React, réécriture SPA via `vercel.json`.
- **Render** : API Express (`node server/server.js`).
- **MongoDB Atlas** : cluster M0 gratuit.
- **Google Gemini** : modèle `gemini-3.5-flash-lite`, appelé uniquement
  par le serveur (clé jamais exposée au navigateur).

## Variables d'environnement

| Variable | Où | Rôle |
|----------|-----|------|
| `MONGO_URI` | Render | Chaîne de connexion Atlas |
| `JWT_SECRET` | Render | Signature des jetons |
| `GEMINI_API_KEY` | Render | Clé Google AI Studio |
| `CORS_ORIGINS` | Render | Origines autorisées |
| `VITE_API_URL` | Vercel | URL publique de l'API |


## Compte de test

Aucun mot de passe réel dans ce fichier.