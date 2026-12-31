import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchGameDetails } from "../utils/rawgApi";
import type { GameDetails } from "../utils/types";
import "../styles/GameDetailsPage.css";

function GameDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const [game, setGame] = useState<GameDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGameDetails() {
      if (!id) {
        setError("No se encontró el videojuego solicitado.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await fetchGameDetails(id);

        if (active) {
          setGame(data);
        }
      } catch {
        if (active) {
          setError(
            "No se pudo cargar la información del videojuego. Inténtalo de nuevo más tarde."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGameDetails();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="game-details">
        <p className="game-details__message">
          Cargando información del videojuego...
        </p>
      </main>
    );
  }

  if (error || !game) {
    return (
      <main className="game-details">
        <p className="game-details__error" role="alert">
          {error || "No se encontró el videojuego."}
        </p>

        <Link to="/" className="game-details__back">
          Volver al catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="game-details">
      <Link to="/" className="game-details__back">
        ← Volver al catálogo
      </Link>

      <section className="game-details__hero">
        <img
          className="game-details__image"
          src={game.background_image || "/placeholder-game.svg"}
          alt={`Portada de ${game.name}`}
        />

        <div className="game-details__content">
          <p className="game-details__subtitle">
            DETALLES DEL VIDEOJUEGO
          </p>

          <h1>{game.name}</h1>

          <div className="game-details__ratings">
            <span>⭐ {game.rating > 0 ? game.rating : "Sin puntuación"}</span>

            <span>
              Metacritic: {game.metacritic ?? "Sin puntuación"}
            </span>
          </div>

          <p className="game-details__release">
            <strong>Fecha de lanzamiento:</strong>{" "}
            {game.released
              ? new Date(`${game.released}T00:00:00`).toLocaleDateString(
                  "es-CO"
                )
              : "Desconocida"}
          </p>

          <div className="game-details__section">
            <h2>Géneros</h2>

            <div className="game-details__tags">
              {game.genres.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>
          </div>

          <div className="game-details__section">
            <h2>Plataformas</h2>

            <div className="game-details__tags">
              {game.platforms.map((item) => (
                <span key={item.platform.id}>
                  {item.platform.name}
                </span>
              ))}
            </div>
          </div>

          {game.website && (
            <a
              className="game-details__website"
              href={game.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visitar sitio web oficial ↗
            </a>
          )}
        </div>
      </section>

      <section className="game-details__description">
        <h2>Acerca del videojuego</h2>

        <p>
          {game.description_raw ||
            "No hay una descripción disponible para este videojuego."}
        </p>
      </section>
    </main>
  );
}

export default GameDetailsPage;