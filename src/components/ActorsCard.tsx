import { Link } from 'react-router-dom';
import { useState } from 'react';

type Props = {
  id: number;
  name: string;
  profile_path: string | null;
  popularity: number;
};

export default function ActorCard({ id, name, profile_path, popularity }: Props) {
  const [loading, setLoading] = useState(true);

  return (
    <Link to={`/actor/${id}`} className="actor-card d-block position-relative text-decoration-none">
      {loading && (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '180px' }}>
          <div className="spinner-border text-danger" role="status" />
        </div>
      )}
      {profile_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w300${profile_path}`}
          alt={name}
          className={`w-100 ${loading ? 'd-none' : 'd-block'}`}
          onLoad={() => setLoading(false)}
          onError={() => setLoading(false)}
          style={{ height: '180px', objectFit: 'cover' }}
        />
      ) : (
        <div className="bg-dark d-flex justify-content-center align-items-center" style={{ height: '180px' }}>
          <span className="text-muted">Ingen bild</span>
        </div>
      )}

      <div className="card-img-overlay">
        <h6 className="card-title">{name}</h6>
        <p className="popularity">Popularity: {popularity.toFixed(1)}</p>
      </div>
    </Link>
  );
}