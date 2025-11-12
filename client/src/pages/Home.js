import { useEffect, useState } from 'react';
import { getAds } from '../api';
import AdCard from '../components/AdCard';

export default function Home() {
  const [ads, setAds] = useState([]);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    setStatus('loading');
    getAds().then(setAds).then(() => setStatus('idle')).catch(() => setStatus('error'));
  }, []);

  if (status === 'loading') return <div className="container"><p>Ładowanie…</p></div>;
  if (status === 'error')   return <div className="container"><p>Błąd pobierania.</p></div>;
  if (!ads.length)          return <div className="container"><h1 className="h1">Brak ogłoszeń</h1></div>;

  return (
    <div className="container">
      <h1 className="h1">Ogłoszenia</h1>
      <div className="grid">
        {ads.map(ad => <AdCard key={ad._id} ad={ad} />)}
      </div>
    </div>
  );
}
