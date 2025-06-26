import { useQuery } from '@tanstack/react-query';
import { getPopular } from '../services/Movieapi';
import type { MovieApiResponse } from '../types/movie';

export function usePopularMovies() {
  return useQuery<MovieApiResponse>({
    queryKey: ['popularMovies'],
    queryFn: () => getPopular(),
  });
}