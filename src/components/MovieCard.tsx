import type { Movie } from '../types/movie';
import { Link } from 'react-router-dom';

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  return (
    <Link to={`/movie/${movie.id}`} className="text-decoration-none text-light">
      <div
        className="card movie-card border-0 bg-dark shadow-sm position-relative overflow-hidden"
        style={{ borderRadius: '1rem', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
      >
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="card-img-top"
            style={{
              borderRadius: '1rem 1rem 0 0',
              height: '320px',
              objectFit: 'cover',
              transition: 'opacity 0.3s ease',
            }}
          />
        ) : (
          <div
            className="d-flex justify-content-center align-items-center bg-secondary text-white"
            style={{ height: '320px', borderRadius: '1rem 1rem 0 0' }}
          >
            Ingen bild
          </div>
        )}

        <div className="card-body px-3 py-2">
          <h6 className="card-title mb-1 text-truncate">{movie.title}</h6>
          <small className="text-muted">{movie.release_date}</small>
        </div>

        <div className="hover-overlay position-absolute top-0 start-0 w-100 h-100 bg-black bg-opacity-50 opacity-0 hover-opacity-100 d-flex justify-content-center align-items-center">
          <p className="text-white fw-bold m-0">Visa mer</p>
        </div>
      </div>
    </Link>
  );
}