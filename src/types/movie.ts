import type { Actor } from "./actor";

export interface Movie {
    runtime: string;
    original_language: string;
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    release_date: string;
    vote_average: number;
    genres: { id: number; name: string }[];
    credits?: Credits; 
  }
  export type Credits = {
    cast: Actor[];
}
    
  export interface MovieApiResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
  }