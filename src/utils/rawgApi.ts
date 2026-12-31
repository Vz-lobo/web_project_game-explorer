import type {
  FilterOption,
  FilterResponse,
  GameDetails,
  GamesResponse,
} from "./types";

const API_URL = "https://api.rawg.io/api";
const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const filterOptionsCache = new Map<
  string,
  Promise<FilterOption[]>
>();

interface FetchGamesParams {
  search?: string;
  page?: number;
  genres?: string;
  platforms?: string;
}

async function request<T>(
  endpoint: string,
  queryParams: Record<string, string>,
  errorMessage: string
): Promise<T> {
  if (!API_KEY) {
    throw new Error("No se encontró la API Key de RAWG.");
  }

  const params = new URLSearchParams({
    key: API_KEY,
    ...queryParams,
  });

  const response = await fetch(
    `${API_URL}/${endpoint}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json() as Promise<T>;
}

async function fetchFilterOptions(
  endpoint: string
): Promise<FilterOption[]> {
  const cachedOptions = filterOptionsCache.get(endpoint);

  if (cachedOptions) {
    return cachedOptions;
  }

  const requestPromise = request<FilterResponse>(
    endpoint,
    { page_size: "40" },
    "No se pudieron obtener las opciones de filtrado."
  )
    .then((data) => data.results)
    .catch((error: unknown) => {
      filterOptionsCache.delete(endpoint);
      throw error;
    });

  filterOptionsCache.set(endpoint, requestPromise);

  return requestPromise;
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
  const params: Record<string, string> = {
    page: String(page),
    page_size: "12",
  };

  if (search.trim()) {
    params.search = search.trim();
  }

  if (genres) {
    params.genres = genres;
  }

  if (platforms) {
    params.platforms = platforms;
  }

  return request<GamesResponse>(
    "games",
    params,
    "No se pudieron obtener los videojuegos."
  );
}

export async function fetchGameDetails(
  id: string
): Promise<GameDetails> {
  return request<GameDetails>(
    `games/${id}`,
    {},
    "No se pudo obtener la información del videojuego."
  );
}