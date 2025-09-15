import axios from "axios";
import type { Movie } from "../types/movie";

const BASE_URL = 'https://api.themoviedb.org/3';

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export async function fetchMovies(query: string, page: number = 1): Promise<MoviesResponse> {
  try {
    const response = await axios.get<MoviesResponse>(`${BASE_URL}/search/movie`, {
      params: { query, page },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    });

    return response.data;
  } catch {
    throw new Error('Failed to fetch movies');
  }
}