import type { GenresResponse } from "../types/genre";
import type { MovieApiResponse } from "../types/movie";


const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

type Params = Record<string, string | number | boolean>;

async function fetchFromTMDB(endpoint: string, params: Params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  const defaultParams = {
    api_key: API_KEY,
    language: 'sv-SE',
    include_adult: false,
  };
  const combinedParams = { ...defaultParams, ...params };

  Object.entries(combinedParams).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.statusText}`);
  }
  return await response.json();
}

export async function getNowPlaying(page = 1) {
  return fetchFromTMDB('/movie/now_playing', { page });
}

export async function getPopular(page = 1): Promise<MovieApiResponse> {
    return fetchFromTMDB('/movie/popular', { page });
  }

export async function getTopRated(page = 1) {
  return fetchFromTMDB('/movie/top_rated', { page });
}

export async function getMovieDetails(movieId: number) {
  return fetchFromTMDB(`/movie/${movieId}`, { append_to_response: 'credits' });
}

export async function getActorDetails(actorId: number) {
  return fetchFromTMDB(`/person/${actorId}`, { language: '' });
}

export async function getActorCredits(actorId: number) {
  return fetchFromTMDB(`/person/${actorId}/combined_credits`);
}

export async function getGenres(): Promise<GenresResponse> {
  return fetchFromTMDB('/genre/movie/list');
}

export async function getMoviesByGenre(genreId: number, page = 1) {
return fetchFromTMDB('/discover/movie', { with_genres: genreId, page });
}

export async function getMoviesByActor(actorId: number, page = 1) {
  return fetchFromTMDB('/discover/movie', { with_cast: actorId, page });
}