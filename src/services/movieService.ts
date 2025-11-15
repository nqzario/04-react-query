import axios, { type AxiosRequestConfig } from "axios";
import type { Movie } from "../types/movie";

interface FetchMoviesResponse {
  results: Movie[];
  total_pages: number;
}

async function fetchMovies(
  query: string,
  page: number = 1
): Promise<FetchMoviesResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  const config: AxiosRequestConfig = {
    params: {
      query,
      language: "en-US",
      page,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.get<FetchMoviesResponse>(
    "https://api.themoviedb.org/3/search/movie",
    config
  );

  return response.data;
}

export default fetchMovies;
