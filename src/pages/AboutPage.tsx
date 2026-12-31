import "../styles/AboutPage.css";

function AboutPage() {
  return (
    <main className="about">
      <section className="about__content">
        <p className="about__subtitle">CONOCE EL PROYECTO</p>

        <h1>
          Sobre <span>Game Explorer</span>
        </h1>

        <p className="about__intro">
          Game Explorer es una aplicación web creada para los amantes
          de los videojuegos. Su objetivo es facilitar el descubrimiento
          de nuevos títulos mediante un catálogo conectado a una API
          externa.
        </p>

        <div className="about__section">
          <h2>¿Qué puedes hacer?</h2>

          <ul>
            <li>Explorar un catálogo de videojuegos.</li>
            <li>Buscar títulos por su nombre.</li>
            <li>Filtrar videojuegos por género y plataforma.</li>
            <li>Consultar información detallada de cada videojuego.</li>
            <li>Descubrir puntuaciones, fechas de lanzamiento y descripciones.</li>
          </ul>
        </div>

        <div className="about__section">
          <h2>Tecnologías utilizadas</h2>

          <div className="about__technologies">
            <span>React</span>
            <span>TypeScript</span>
            <span>Vite</span>
            <span>CSS</span>
            <span>React Router</span>
            <span>RAWG API</span>
          </div>
        </div>

        <div className="about__section">
          <h2>Sobre el desarrollo</h2>

          <p>
            Este proyecto fue desarrollado como parte del proyecto
            final del bootcamp de desarrollo web de TripleTen.
            Su construcción permitió poner en práctica conocimientos
            de desarrollo Front-End, consumo de APIs, organización
            de componentes, manejo de estados y navegación entre páginas.
          </p>
        </div>

        <p className="about__closing">
          Explora. Descubre. Juega.
        </p>
      </section>
    </main>
  );
}

export default AboutPage;