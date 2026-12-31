import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import GameCard from "../components/GameCard";
import {
  fetchGames,
  fetchGenres,
  fetchPlatforms,
} from "../utils/rawgApi";
import type { FilterOption, Game } from "../utils/types";
import "../styles/HomePage.css";

function HomePage() {
  const [games, setGames] = useState<Game[]>([]);
  const [genres, setGenres] = useState<FilterOption[]>([]);
  const [platforms, setPlatforms] = useState<FilterOption[]>([]);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [filterError, setFilterError] = useState("");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    async function loadFilters() {
      try {
        const [genresData, platformsData] = await Promise.all([
          fetchGenres(),
          fetchPlatforms(),
        ]);

        setGenres(genresData);
        setPlatforms(platformsData);
      } catch {
        setFilterError("No se pudieron cargar los filtros de búsqueda.");
      }
    }

    loadFilters();
  }, []);

  useEffect(() => {
    let active = true;

    async function loadGames() {
      setLoading(true);
      setError("");
      setGames([]);
      setPage(1);
      setHasMore(false);

      try {
        const data = await fetchGames({
          search: submittedSearch,
          page: 1,
          genres: selectedGenre,
          platforms: selectedPlatform,
        });

        if (active) {
          setGames(data.results);
          setHasMore(Boolean(data.next));
        }
      } catch {
        if (active) {
          setError(
            "Algo salió mal con la solicitud. Puede ser un problema de conexión o del servidor. Inténtalo de nuevo más tarde."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGames();

    return () => {
      active = false;
    };
  }, [submittedSearch, selectedGenre, selectedPlatform]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loadingMore) {
      return;
    }

    setSubmittedSearch(search.trim());
  }

  async function handleLoadMore() {
    if (loadingMore || !hasMore || loading) {
      return;
    }

    setLoadingMore(true);
    setError("");

    try {
      const nextPage = page + 1;

      const data = await fetchGames({
        search: submittedSearch,
        page: nextPage,
        genres: selectedGenre,
        platforms: selectedPlatform,
      });

      setGames((previousGames) => [
        ...previousGames,
        ...data.results,
      ]);

      setPage(nextPage);
      setHasMore(Boolean(data.next));
    } catch {
      setError(
        "No se pudieron cargar más videojuegos. Inténtalo de nuevo."
      );
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <main className="home">
      <section className="home__hero">
        <p className="home__subtitle">
          TU PRÓXIMA AVENTURA COMIENZA AQUÍ
        </p>

        <h1>
          DESCUBRE TU
          <span> PRÓXIMO JUEGO</span>
        </h1>

        <p className="home__description">
          Explora miles de videojuegos, descubre nuevos mundos y encuentra
          tu próxima aventura favorita.
        </p>

        <form className="home__search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Busca tu próximo videojuego..."
            aria-label="Buscar videojuegos"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={loadingMore}
          />

          <button type="submit" disabled={loadingMore}>
            Buscar
          </button>
        </form>
      </section>

      <section className="home__catalog">
        <h2>
          {submittedSearch
            ? `Resultados para "${submittedSearch}"`
            : "Explora videojuegos"}
        </h2>

        <div className="home__filters">
          <select
            aria-label="Filtrar por género"
            value={selectedGenre}
            onChange={(event) => setSelectedGenre(event.target.value)}
            disabled={loadingMore}
          >
            <option value="">Todos los géneros</option>

            {/* RAWG identifica los géneros mediante su slug */}
            {genres.map((genre) => (
              <option key={genre.id} value={genre.slug}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por plataforma"
            value={selectedPlatform}
            onChange={(event) => setSelectedPlatform(event.target.value)}
            disabled={loadingMore}
          >
            <option value="">Todas las plataformas</option>

            {/* RAWG identifica las plataformas mediante su ID */}
            {platforms.map((platform) => (
              <option key={platform.id} value={platform.id}>
                {platform.name}
              </option>
            ))}
          </select>
        </div>

        {filterError && (
          <p className="home__error" role="alert">
            {filterError}
          </p>
        )}

        {loading && (
          <p className="home__message">Cargando videojuegos...</p>
        )}

        {!loading && error && (
          <p className="home__error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && games.length === 0 && (
          <p className="home__message">No se encontró nada.</p>
        )}

        {!loading && games.length > 0 && (
          <div className="home__grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}

        {!loading && hasMore && games.length > 0 && (
          <button
            className="home__load-more"
            type="button"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            {loadingMore
              ? "Cargando..."
              : "Mostrar más videojuegos"}
          </button>
        )}
      </section>
    </main>
  );
}

export default HomePage;