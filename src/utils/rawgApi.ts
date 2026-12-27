import type {
  FilterOption,
  FilterResponse,
  GameDetails,
  GamesResponse,
} from "./types";

const API_URL = "https://api.rawg.io/api";
const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

interface FetchGamesParams {
  search?: string;
  page?: number;
  genres?: string;
  platforms?: string;
}

async function fetchFilterOptions(
  endpoint: string
): Promise<FilterOption[]> {
  if (!API_KEY) {
    throw new Error("No se encontró la API Key de RAWG.");
  }

  const params = new URLSearchParams({
    key: API_KEY,
    page_size: "40",
  });

  const response = await fetch(
    `${API_URL}/${endpoint}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("No se pudieron obtener las opciones de filtrado.");
  }

  const data = (await response.json()) as FilterResponse;

  return data.results;
}

export async function fetchGenres(): Promise<FilterOption[]> {
  return fetchFilterOptions("genres");
}

export async function fetchPlatforms(): Promise<FilterOption[]> {
  return fetchFilterOptions("platforms");
}

export async function fetchGames({
  search = "",
  page = 1,
  genres,
  platforms,
}: FetchGamesParams = {}): Promise<GamesResponse> {
  if (!API_KEY) {
    throw new Error("No se encontró la API Key de RAWG.");
  }

  const params = new URLSearchParams({
    key: API_KEY,
    page: String(page),
    page_size: "12",
  });

  if (search.trim()) {
    params.set("search", search.trim());
  }

  if (genres) {
    params.set("genres", genres);
  }

  if (platforms) {
    params.set("platforms", platforms);
  }

  const response = await fetch(`${API_URL}/games?${params.toString()}`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los videojuegos.");
  }

  return response.json() as Promise<GamesResponse>;
}

export async function fetchGameDetails(
  id: string
): Promise<GameDetails> {
  if (!API_KEY) {
    throw new Error("No se encontró la API Key de RAWG.");
  }

  const params = new URLSearchParams({
    key: API_KEY,
  });

  const response = await fetch(
    `${API_URL}/games/${id}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("No se pudo obtener la información del videojuego.");
  }

  return response.json() as Promise<GameDetails>;
}