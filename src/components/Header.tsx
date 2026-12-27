import "../styles/Header.css";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          GAME<span>EXPLORER</span>
        </Link>

        <nav className="header__nav">
          <NavLink to="/" className="header__link">
            Inicio
          </NavLink>

          <NavLink to="/about" className="header__link">
            Sobre mí
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;