import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('IA & Securite');
  const [contenu, setContenu] = useState('');
  const [ton, setTon] = useState('academique');          // <-- Défi 1
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/articles', { titre, categorie, contenu });
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Publication refusee (HTTP 401).');
    }
  };

  const handleGenererIA = async () => {
    if (!titre.trim()) {
      return setErreur('Saisissez d’abord un titre.');
    }

    try {
      setErreur('');
      setLoadingAI(true);

      // L’intercepteur Axios (Séance 8) ajoute le Bearer automatiquement
      const res = await api.post('/ai/draft', { titre, ton });   // <-- ton envoyé

      setContenu(res.data.brouillon);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur assistant Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', background: 'white', padding: '26px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ fontSize: '1.45rem', fontWeight: 'bold', marginBottom: '14px' }}>
        Publier un Article (Assistant Gemini + JWT)
      </h2>
      {erreur && (
        <p style={{ background: '#fef2f2', color: '#b91c1c', padding: '10px', borderRadius: '6px', marginBottom: '12px' }}>
          {erreur}
        </p>
      )}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="text"
          placeholder="Sujet / Titre de l'article"
          required
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="IA & Securite">IA &amp; Securite</option>
            <option value="DevOps">DevOps &amp; Cloud</option>
            <option value="Architecture">Architecture MERN</option>
          </select>

          {/* Défi 1 : menu déroulant du ton */}
          <select
            value={ton}
            onChange={(e) => setTon(e.target.value)}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="academique">Académique</option>
            <option value="vulgarisation">Vulgarisation</option>
            <option value="synthetique">Synthétique</option>
          </select>

          <button
            type="button"
            onClick={handleGenererIA}
            disabled={loadingAI}
            style={{ padding: '10px 14px', borderRadius: '6px', border: 'none', background: '#6d28d9', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {loadingAI ? 'Génération Gemini...' : 'Générer brouillon (Gemini)'}
          </button>
        </div>

        <textarea
          rows={6}
          placeholder="Contenu de l'article..."
          required
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button type="submit" className="btn-primary">Publier l'article</button>
      </form>
    </div>
  );
}