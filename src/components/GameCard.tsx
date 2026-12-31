import { Link } from "react-router-dom";
import type { Game } from "../utils/types";
import "../styles/GameCard.css";

interface GameCardProps {
  game: Game;
}

function GameCard({ game }: GameCardProps) {
  return (
    <Link to={`/games/${game.id}`} className="game-card__link">
      <article className="game-card">
        <img
          className="game-card__image"
          src={game.background_image || "/placeholder-game.svg"}
          alt={`Portada de ${game.name}`}
          loading="lazy"
        />

        <div className="game-card__content">
          <div className="game-card__genres">
            {game.genres.slice(0, 2).map((genre) => (
              <span key={genre.id}>{genre.name}</span>
            ))}
          </div>

          <h3>{game.name}</h3>

          <div className="game-card__info">
            <span>⭐ {game.rating > 0 ? game.rating : "Sin puntuación"}</span>

            <span>
              {game.released
                ? new Date(`${game.released}T00:00:00`).toLocaleDateString(
                    "es-CO"
                  )
                : "Fecha desconocida"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default GameCard;