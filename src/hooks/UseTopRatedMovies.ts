import { useQuery } from '@tanstack/react-query';
import { getTopRated } from '../services/Movieapi';
import type { MovieApiResponse } from '../types/movie';

export function useTopRatedMovies() {
  return useQuery<MovieApiResponse>({
    queryKey: ['topRatedMovies'],
    queryFn: () => getTopRated(),
  });
}