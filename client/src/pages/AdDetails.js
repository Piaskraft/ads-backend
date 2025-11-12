import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAd } from '../api';
import { IMGS_URL } from '../config';

export default function AdDetails() {
  const { id } = useParams();
  const [ad, setAd] = useState(null);
  const [status, setStatus] = useState('loading'); // loading|error|ready

  useEffect(() => {
    setStatus('loading');
    getAd(id).then(data => {
      setAd(data);
      setStatus('ready');
    }).catch(() => setStatus('error'));
  }, [id]);

  if (status === 'loading') return <div className="container"><p>Ładowanie…</p></div>;
  if (status === 'error')   return <div className="container"><p>Nie znaleziono ogłoszenia.</p></div>;
  if (!ad) return null;

  const img = ad.image ? IMGS_URL + ad.image : null;

  return (
    <div className="container">
      <div style={{margin:'18px 0'}}>
        <Link to="/" className="btn pill">← Wróć</Link>
      </div>

      <div className="detail">
        <div className="detail-media">
          {img ? (
            <img src={img} alt={ad.title} className="detail-img" />
          ) : (
            <div className="detail-img placeholder" />
          )}
        </div>

        <div className="detail-body">
          <h1 className="h1" style={{marginTop:0}}>{ad.title}</h1>

          <div className="meta" style={{marginBottom:10}}>
            {ad.location} • {ad.published ? new Date(ad.published).toLocaleDateString() : ''}
          </div>

          <div className="price" style={{fontSize:28, margin:'6px 0 16px'}}>
            {ad.price != null ? Number(ad.price).toFixed(2) + ' €' : ''}
          </div>

          {ad.author?.login && (
            <div className="meta" style={{marginBottom:16}}>
              Autor: <strong style={{color:'var(--text)'}}>{ad.author.login}</strong>
            </div>
          )}

          <div className="card" style={{padding:16}}>
            <h3 style={{margin:'0 0 8px'}}>Opis</h3>
            <p style={{margin:0, whiteSpace:'pre-line'}}>{ad.content || ad.description || '—'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
