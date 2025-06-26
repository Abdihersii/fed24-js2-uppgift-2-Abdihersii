import { useQuery } from '@tanstack/react-query';
import { getMovieDetails } from '../services/Movieapi';
import type { Movie } from '../types/movie';

export function useMovieDetails(movieId: number) {
  return useQuery<Movie>({
    queryKey: ['movieDetails', movieId],
    queryFn: () => getMovieDetails(movieId),
    enabled: !!movieId, 
  });
}