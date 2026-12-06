import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import { protect } from './middleware/authMiddleware.js';
// TODO (ETAPE 1B - Routeur IA) : Apres avoir cree server/routes/aiRoutes.js, importez-le ici :
import aiRoutes from './routes/aiRoutes.js';


const app = express();
app.set('trust proxy', 1);

const PORT = process.env.PORT || 5000;
// 1. Configuration CORS : autoriser uniquement les origines définies
const allowedOrigins = (
  process.env.CORS_ORIGINS || 'http://localhost:5173'
)
  .split(',')
  .map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return cb(null, true);
    }

    cb(new Error('Origine bloquée par CORS_ORIGINS'));
  }
}));

// 2. Sonde de disponibilité vérifiée par Render à chaque déploiement
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.disable('x-powered-by');
// TODO (ETAPE 3 - Cloud) : Remplacer cors() par une liste blanche dynamique CORS_ORIGINS
app.use(cors());
app.use(express.json());

let articles = [
  {
    id: '1',
    titre: 'Architecture BFF : Proteger sa Cle Gemini cote Express',
    auteur: 'Dr. Abdelweheb GUEDDES',
    categorie: 'IA & Securite',
    contenu:
      'Une cle API LLM ne doit jamais figurer dans le code React. Le serveur Express agit comme proxy BFF authentifie par JWT afin d isoler GEMINI_API_KEY dans .env.'
  },
  {
    id: '2',
    titre: 'Deploiement Cloud MERN : Atlas, Render et Vercel',
    auteur: 'Equipe Polytech Sousse',
    categorie: 'DevOps',
    contenu:
      'Le passage en production decouple le bundle statique React (Vercel + vercel.json) de l API REST Express (Render + CORS_ORIGINS + /api/health).'
  }
];

// TODO (ETAPE 3 - Cloud) : Ajouter la sonde GET /api/health retournee a Render

// Routeur Auth (deja fonctionnel depuis la Seance 8)
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// TODO (ETAPE 1C - Routeur IA) : Monter le routeur IA sur le prefixe /api/ai :
// app.use('/api/ai', aiRoutes);

// CRUD Articles (deja fonctionnel depuis la Seance 8)
app.get('/api/articles', (req, res) => res.status(200).json(articles));

app.get('/api/articles/:id', (req, res) => {
  const art = articles.find((a) => a.id === req.params.id);
  if (!art) return res.status(404).json({ message: 'Article introuvable.' });
  res.status(200).json(art);
});

app.post('/api/articles', protect, (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre || !contenu) return res.status(400).json({ message: 'Titre et contenu requis.' });
  const created = { id: String(Date.now()), titre, auteur: req.user.name, categorie: categorie || 'MERN', contenu };
  articles.unshift(created);
  res.status(201).json(created);
});

app.delete('/api/articles/:id', protect, (req, res) => {
  articles = articles.filter((a) => a.id !== req.params.id);
  res.status(200).json({ message: 'Article supprime.' });
});

app.listen(PORT, () => console.log(`Serveur Express Base S8 (Starter S9) actif sur le port ${PORT}`));
