import { useQuery } from '@tanstack/react-query';
import { getGenres } from '../services/Movieapi';
import type { Genre } from '../types/genre';

type GenresResponse = {
  genres: Genre[];
};

export function useGenres() {
  return useQuery<GenresResponse, Error>({
    queryKey: ['genres'],
    queryFn: getGenres,
  });
}