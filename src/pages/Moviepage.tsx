import { useParams, Link } from 'react-router-dom';
import { useMovieDetails } from '../hooks/UseMovieDetails';

export default function MoviePage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);

  const { data: movie, isLoading, isError } = useMovieDetails(movieId);

  if (isLoading) return <p className="text-center mt-5">Loading movie details...</p>;
  if (isError || !movie) return <p className="text-danger text-center mt-5">Failed to load movie details.</p>;

  return (
    <main className="container py-5">
      <h1 className="display-4 fw-bold mb-4">{movie.title}</h1>

      <div className="text-center mb-4">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="img-fluid rounded shadow"
        />
      </div>

      <div className="mb-4">
        <p><strong>Runtime:</strong> {movie.runtime} min</p>
        <p><strong>Original Language:</strong> {movie.original_language}</p>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
        <p><strong>Average Voting:</strong> {(movie.vote_average * 10).toFixed(0)}%</p>
        <p><strong>Genres:</strong> {movie.genres.map(g => g.name).join(', ')}</p>
      </div>

      <p className="mb-5">{movie.overview}</p>

      <h2 className="h4 mb-3">Cast</h2>
      <div className="movie-row">
        {movie.credits?.cast.slice(0, 20).map(actor => (
          <Link to={`/actor/${actor.id}`} key={actor.id} className="actor-card text-decoration-none">
            {actor.profile_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                alt={actor.name}
              />
            ) : (
              <div className="bg-secondary d-flex justify-content-center align-items-center no-image-placeholder">
                <span className="text-light">No image</span>
              </div>
            )}
            <div className="card-img-overlay">
              <h5 className="card-title">{actor.name}</h5>
              <p className="popularity">{actor.character}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}