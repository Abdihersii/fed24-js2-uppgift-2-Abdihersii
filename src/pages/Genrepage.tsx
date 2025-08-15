import { useParams, Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getGenres, getMoviesByGenre } from '../services/Movieapi';
import Pagination from '../components/Pagination';
import type { Genre } from '../types/genre';
import type { Movie } from '../types/movie';

type MoviesResponse = {
  results: Movie[];
  total_pages: number;
};

type GenresResponse = {
  genres: Genre[];
};

export default function GenrePage() {
  const { genreId } = useParams() as { genreId: string };
  const genreIdNum = Number(genreId);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page')) || 1;

  // Hämta genrer
  const { data: genresData, isPending: loadingGenres, isError: errorGenres } =
    useQuery<GenresResponse, Error>({
      queryKey: ['genres'],
      queryFn: getGenres,
    });

  // Hämta filmer för vald genre + sida
  const { data: moviesData, isPending: loadingMovies, isError: errorMovies } =
    useQuery<MoviesResponse, Error>({
      queryKey: ['moviesByGenre', genreIdNum, pageFromUrl],
      queryFn: () => getMoviesByGenre(genreIdNum, pageFromUrl),
      enabled: !isNaN(genreIdNum),
      staleTime: 1000 * 60,
    });

  if (loadingGenres) return <p className="text-center my-5">Loading genres...</p>;
  if (errorGenres) return <p className="text-danger text-center my-5">Failed to load genres.</p>;
  if (loadingMovies) return <p className="text-center my-5">Loading movies...</p>;
  if (errorMovies) return <p className="text-danger text-center my-5">Failed to load movies.</p>;

  const genreName = genresData?.genres.find((g) => g.id === genreIdNum)?.name ?? 'Genre';
  const movies = moviesData?.results ?? [];
  const totalPages = moviesData?.total_pages ?? 1;

  return (
    <main className="container py-4">
      <h1 className="mb-4">Movies in genre: {genreName}</h1>

      {movies.length === 0 ? (
        <p>No movies found in this genre.</p>
      ) : (
        <>
          <div className="row">
            {movies.map((movie) => (
              <div key={movie.id} className="col-6 col-sm-4 col-md-3 mb-4">
                <Link
                  to={`/movie/${movie.id}`}
                  className="card h-100 shadow-sm bg-dark text-white text-decoration-none"
                >
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                      alt={movie.title}
                      className="card-img-top"
                      style={{ height: '320px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      className="d-flex justify-content-center align-items-center bg-secondary text-white"
                      style={{ height: '320px' }}
                    >
                      No image
                    </div>
                  )}
                  <div className="card-body">
                    <h6 className="card-title text-truncate">{movie.title}</h6>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={pageFromUrl}
            totalPages={totalPages}
            onPageChange={(page) => setSearchParams({ page: String(page) })}
          />
        </>
      )}
    </main>
  );
}