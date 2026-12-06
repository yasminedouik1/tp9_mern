import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  genererBrouillon,
  resumerArticle
} from '../services/geminiService.js';

import { aiDraftLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/draft', protect, aiDraftLimiter, async (req, res) => {
  const { titre, ton } = req.body;

  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({
      message: 'Titre requis (3 caractères min).'
    });
  }

  try {
    const brouillon = await genererBrouillon(titre.trim(), ton);

    res.status(200).json({ brouillon });
  } catch (err) {
    res.status(502).json({
      message: 'Erreur lors de la génération Gemini.'
    });
  }
});

// 2. POST /api/ai/summarize
// Synthèse JSON en 3 points clés pour ArticleDetail.jsx
router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;

  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({
      message: 'Contenu trop court pour un résumé.'
    });
  }

  try {
    const synthese = await resumerArticle(
      titre || 'Article MERN',
      contenu.trim()
    );

    res.status(200).json(synthese);
  } catch (err) {
    res.status(502).json({
      message: 'Erreur lors de la synthèse Gemini.'
    });
  }
});

export default router;