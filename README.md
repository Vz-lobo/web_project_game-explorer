# 🎮 Game Explorer

Aplicación web desarrollada con React y TypeScript que permite explorar videojuegos de diferentes géneros y plataformas mediante la API de RAWG.

El proyecto ofrece un catálogo interactivo donde los usuarios pueden buscar videojuegos, aplicar filtros y consultar información detallada de cada título.

## 🚀 Demo

**Aplicación desplegada:** Pendiente de despliegue.

**Repositorio de GitHub:** https://github.com/Vz-lobo/web_project_game-explorer

## ✨ Funcionalidades

- Exploración de un catálogo de videojuegos.
- Búsqueda de videojuegos por nombre.
- Filtrado por género.
- Filtrado por plataforma.
- Combinación de filtros.
- Paginación para cargar más resultados.
- Visualización de portadas y puntuaciones.
- Página individual con información detallada de cada videojuego.
- Navegación entre páginas mediante React Router.
- Diseño adaptable a diferentes tamaños de pantalla.
- Manejo de estados de carga, errores y resultados vacíos.

## 🛠️ Tecnologías utilizadas

- React
- TypeScript
- Vite
- CSS3
- React Router DOM
- Normalize.css
- RAWG Video Games Database API
- ESLint
- Git y GitHub

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Vz-lobo/web_project_game-explorer.git
```

### 2. Entrar al proyecto

```bash
cd web_project_game-explorer
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar la API Key

El proyecto utiliza RAWG API para obtener información de los videojuegos.

Crea un archivo `.env` en la raíz del proyecto y agrega:

```env
VITE_RAWG_API_KEY=tu_api_key_de_rawg
```

Puedes obtener una API Key desde el sitio oficial de RAWG:

https://rawg.io/apidocs

El archivo `.env` no debe subirse al repositorio.

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:5173/
```

## 🧪 Validación del proyecto

Para comprobar la compilación de TypeScript y generar la versión de producción:

```bash
npm run build
```

Para ejecutar ESLint:

```bash
npm run lint
```

## 🌐 API utilizada

**RAWG Video Games Database API**

RAWG proporciona información sobre videojuegos, incluyendo nombres, imágenes, fechas de lanzamiento, géneros, plataformas y puntuaciones.

Documentación:

https://rawg.io/apidocs

## 👨‍💻 Desarrollo

Este proyecto fue desarrollado como parte del proyecto final del bootcamp de desarrollo web de TripleTen.

Su desarrollo permitió aplicar conocimientos de React, TypeScript, consumo de APIs externas, componentes reutilizables, manejo de estados, navegación y diseño responsive.

---

## Despliegue

La aplicación está desplegada en Vercel:

https://webprojectgame-explorer-g5fb7luqc-vz-lobo.vercel.app/

**Game Explorer — Explora. Descubre. Juega.**

Autor : Manuel Lodis
