import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

type Props = {
  movies: Movie[];
};

export default function Hero({ movies }: Props) {
  const validMovies = movies.filter((movie) => movie.poster_path).slice(0, 3);

  return (
    <div id="heroCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
      <div className="carousel-inner">
        {validMovies.map((movie, index) => (
          <div
            key={movie.id}
            className={`carousel-item ${index === 0 ? 'active' : ''}`}
          >
            <Link to={`/movie/${movie.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                className="d-block w-100"
                alt={movie.title}
                style={{
                  height: '75vh',
                  objectFit: 'cover',
                  filter: 'brightness(70%)'
                }}
              />
              <div className="carousel-caption d-none d-md-block">
                <h2>{movie.title}</h2>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Kontroller */}
      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Föregående</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Nästa</span>
      </button>
    </div>
  );
}