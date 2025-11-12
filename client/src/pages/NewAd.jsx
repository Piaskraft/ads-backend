import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAd } from '../api';

export default function NewAd() {
  const nav = useNavigate();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const ad = await createAd({
        title,
        price,
        location,
        content,
        image, // backend oczekuje pola pliku o nazwie "image"
      });
      nav(`/ad/${ad._id || ad.id}`); // przejście do szczegółów nowego ogłoszenia
    } catch (e) {
      setErr(e.message || 'Błąd dodawania ogłoszenia');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1>Dodaj ogłoszenie</h1>
      <form onSubmit={onSubmit}>
        <label>Tytuł<br />
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </label><br /><br />

        <label>Cena (EUR)<br />
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
          />
        </label><br /><br />

        <label>Lokalizacja<br />
          <input value={location} onChange={e => setLocation(e.target.value)} required />
        </label><br /><br />

        <label>Opis<br />
          <textarea rows="5" value={content} onChange={e => setContent(e.target.value)} />
        </label><br /><br />

        <label>Zdjęcie<br />
          <input
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files?.[0] || null)}
          />
        </label><br /><br />

        {err && <div style={{ color: 'crimson', marginBottom: 12 }}>{err}</div>}

        <button className="btn pill" disabled={loading}>
          {loading ? 'Wysyłanie…' : 'Zapisz'}
        </button>
      </form>
    </div>
  );
}
