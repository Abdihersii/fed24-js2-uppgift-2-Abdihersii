import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

type Props = {
  id: number;
  name: string;
  profile_path: string | null;
  popularity: number;
};

export default function ActorCard({ id, name, profile_path, popularity }: Props) {
  const [loading, setLoading] = useState(true);

  // Om det inte finns någon bild – inaktivera loading direkt
  useEffect(() => {
    if (!profile_path) setLoading(false);
  }, [profile_path]);

  return (
    <Link
      to={`/actor/${id}`}
      className="actor-card d-block position-relative text-decoration-none"
    >
      {loading && (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: '180px', backgroundColor: '#1f1f1f' }}
        >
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
        <div
          className="actor-placeholder d-flex justify-content-center align-items-center"
          style={{
            height: '180px',
            backgroundColor: '#2c2c2c',
            color: '#aaa',
            fontSize: '0.95rem',
            fontWeight: 500,
          }}
        >
          Ingen bild
        </div>
      )}

      <div className="card-img-overlay">
        <h6 className="card-title">{name}</h6>
        <p className="popularity">Popularity: {popularity.toFixed(1)}</p>
      </div>
    </Link>
  );
}