import type { GenresResponse } from "../types/genre";
import type { MovieApiResponse, Movie } from "../types/movie";
import type { Actor, ActorCredit } from "../types/actor";

const API_KEY: string = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

type Params = Record<string, string | number | boolean>;

async function fetchFromTMDB<T>(endpoint: string, params: Params = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  const defaultParams: Params = {
    api_key: API_KEY,
    language: 'en-US',
    include_adult: false,
  };
  const combinedParams: Params = { ...defaultParams, ...params };

  Object.entries(combinedParams).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.statusText}`);
  }
  return await response.json() as T;
}

export async function getNowPlaying(page = 1): Promise<MovieApiResponse> {
  return fetchFromTMDB<MovieApiResponse>('/movie/now_playing', { page });
}

export async function getPopular(page = 1): Promise<MovieApiResponse> {
  return fetchFromTMDB<MovieApiResponse>('/movie/popular', { page });
}

export async function getTopRated(page = 1): Promise<MovieApiResponse> {
  return fetchFromTMDB<MovieApiResponse>('/movie/top_rated', { page });
}

export async function getMovieDetails(movieId: number): Promise<Movie> {
  return fetchFromTMDB<Movie>(`/movie/${movieId}`, { append_to_response: 'credits' });
}

export async function getGenres(): Promise<GenresResponse> {
  return fetchFromTMDB<GenresResponse>('/genre/movie/list');
}

export async function getMoviesByGenre(genreId: number, page = 1): Promise<MovieApiResponse> {
  return fetchFromTMDB<MovieApiResponse>('/discover/movie', { with_genres: genreId, page });
}

export async function getMoviesByActor(actorId: number, page = 1): Promise<MovieApiResponse> {
  return fetchFromTMDB<MovieApiResponse>('/discover/movie', { with_cast: actorId, page });
}

export async function getActorDetails(actorId: number): Promise<Actor> {
  return fetchFromTMDB<Actor>(`/person/${actorId}`);
}

export async function getActorCredits(actorId: number): Promise<{ cast: ActorCredit[] }> {
  return fetchFromTMDB<{ cast: ActorCredit[] }>(`/person/${actorId}/combined_credits`);
}