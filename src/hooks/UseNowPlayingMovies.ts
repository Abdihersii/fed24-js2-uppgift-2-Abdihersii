import { useQuery } from '@tanstack/react-query';
import { getNowPlaying } from '../services/Movieapi';
import type { MovieApiResponse } from '../types/movie';

export function useNowPlayingMovies() {
    return useQuery<MovieApiResponse>({
      queryKey: ['nowPlayingMovies'],
      queryFn: () => getNowPlaying(),
    });
  }