import { IMGS_URL } from '../config';
import { Link } from 'react-router-dom';

export default function AdCard({ ad }) {
  const img = ad.image ? IMGS_URL + ad.image : null;

  return (
    <Link to={`/ad/${ad._id}`} className="card" style={{ textDecoration:'none', color:'inherit' }}>
      {img && <img className="thumb" src={img} alt={ad.title} />}
      <h3>{ad.title}</h3>
      <div className="meta">
        {ad.location} • {new Date(ad.published).toLocaleDateString()}
      </div>
      <div className="price">{Number(ad.price).toFixed(2)} €</div>
      {ad.author?.login && <div className="meta">Autor: {ad.author.login}</div>}
    </Link>
  );
}
