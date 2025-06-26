import type { Movie } from '../types/movie';
import MovieCard from './MovieCard';

type Props = {
  title: string;
  movies: Movie[];
};

export default function MovieRow({ title, movies }: Props) {
  return (
    <section className="movie-section">
      <h2 className="section-title">{title}</h2>
      <div className="movie-row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}