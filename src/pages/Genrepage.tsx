import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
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
  const [currentPage, setCurrentPage] = useState(1);

  // Hämta genres
  const {
    data: genresData,
    isPending: loadingGenres,
    isError: errorGenres,
  } = useQuery<GenresResponse, Error>({
    queryKey: ['genres'],
    queryFn: getGenres,
  });

  // Hämta filmer inom vald genre
  const {
    data: moviesData,
    isPending: loadingMovies,
    isError: errorMovies,
  } = useQuery<MoviesResponse, Error>({
    queryKey: ['moviesByGenre', genreIdNum, currentPage],
    queryFn: () => getMoviesByGenre(genreIdNum, currentPage),
    enabled: !isNaN(genreIdNum),
    staleTime: 1000 * 60, // 1 minut caching
  });

  // Nollställ sidnummer om genre ändras
  useEffect(() => {
    setCurrentPage(1);
  }, [genreIdNum]);

  if (loadingGenres) return <p className="text-center my-5">Laddar genrer...</p>;
  if (errorGenres) return <p className="text-danger text-center my-5">Kunde inte ladda genrer.</p>;
  if (loadingMovies) return <p className="text-center my-5">Laddar filmer...</p>;
  if (errorMovies) return <p className="text-danger text-center my-5">Kunde inte ladda filmer.</p>;

  const genreName = genresData?.genres.find((g) => g.id === genreIdNum)?.name ?? 'Genre';
  const movies = moviesData?.results ?? [];
  const totalPages = moviesData?.total_pages ?? 1;

  return (
    <main className="container py-4">
      <h1 className="mb-4">Filmer i genren: {genreName}</h1>

      {movies.length === 0 ? (
        <p>Inga filmer hittades i denna genre.</p>
      ) : (
        <>
          <div className="row">
            {movies.map((movie) => (
              <div key={movie.id} className="col-6 col-sm-4 col-md-3 mb-4">
                <div className="card h-100 shadow-sm bg-dark text-white">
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
                      Ingen bild
                    </div>
                  )}
                  <div className="card-body">
                    <h6 className="card-title text-truncate">{movie.title}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}
    </main>
  );
}