import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    api.get(`/articles/${id}`).then((res) => setArticle(res.data)).catch(() => { });
  }, [id]);

  // TODO (ETAPE 2B) : Implementer handleResumer() appelant api.post('/ai/summarize', { titre, contenu })

  const handleDelete = async () => {
    await api.delete(`/articles/${id}`);
    navigate('/articles');
  };

  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre, contenu: article.
          contenu
      });
      setSynthese(res.data); // { points : [ string , string , string ] , tempsLecture : number }
    } finally {
      setLoadingAI(false);
    }
  };

  if (!article) return <p style={{ padding: '30px' }}>Chargement...</p>;

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="badge">{article.categorie}</span>
        {user && (
          <button onClick={handleDelete} style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Supprimer (JWT)
          </button>
        )}
      </div>
      <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>Par <strong>{article.auteur}</strong></p>

      {/* TODO (ETAPE 2B) : Ajouter le panneau "Synthese Express par Gemini" + bouton "Resumer en 3 points cles" */}
      <button
        type="button"
        onClick={handleResumer}
        disabled={loadingAI}
        style={{
          background: '#2563eb',
          color: 'white',
          border: 'none',
          padding: '10px 18px',
          borderRadius: '8px',
          cursor: loadingAI ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          opacity: loadingAI ? 0.6 : 1
        }}
      >
        {loadingAI ? 'Analyse en cours ... ' : 'Resumer en 3 points cles '}
      </ button >
      {synthese && (
        <ul >{synthese.points.map((pt, i) => <li key={i} >{pt} </li >)} </ul >
      )}
      <p style={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}>{article.contenu}</p>
      <div style={{ marginTop: '24px' }}><Link to="/articles">&larr; Retour au catalogue</Link></div>
    </article>
  );
}
