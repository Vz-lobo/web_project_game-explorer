export interface GameGenre {
  id: number;
  name: string;
  slug: string;
}

export interface GamePlatform {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface FilterOption {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  slug: string;
  background_image: string | null;
  released: string | null;
  rating: number;
  metacritic: number | null;
  genres: GameGenre[];
  platforms: GamePlatform[];
}

export interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}

export interface FilterResponse {
  count: number;
  results: FilterOption[];
}

export interface GameDetails extends Game {
  description: string;
  description_raw: string;
  website: string;
}