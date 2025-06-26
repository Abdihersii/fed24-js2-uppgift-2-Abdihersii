import { useParams } from 'react-router-dom';
import { useMovieDetails } from '../hooks/UseMovieDetails';

export default function MoviePage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);

  const { data: movie, isLoading, isError } = useMovieDetails(movieId);

  if (isLoading) return <p>Laddar filmdetaljer...</p>;
  if (isError || !movie) return <p>Det gick inte att hämta filmdetaljer.</p>;

  return (
    <main className="container py-4">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="rounded mb-4"
      />

      <p className="mb-2"><strong>Run Time:</strong> {movie.runtime} min</p>
      <p className="mb-2"><strong>Original Language:</strong> {movie.original_language}</p>
      <p className="mb-2"><strong>Release Date:</strong> {movie.release_date}</p>
      <p className="mb-2"><strong>Average voting:</strong> {(movie.vote_average * 10).toFixed(0)}%</p>
      <p className="mb-2"><strong>Genre:</strong> {movie.genres.map(g => g.name).join(', ')}</p>

      <p className="mb-4">{movie.overview}</p>
    </main>
  );
}