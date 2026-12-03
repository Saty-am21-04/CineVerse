# CineVerse

A responsive movie search and discovery web application built with React, Vite, and Tailwind CSS, powered by the [OMDb API](https://www.omdbapi.com/).

**Live Demo:** [https://cineverse-vha5.onrender.com](https://cineverse-vha5.onrender.com)

## Screenshots

### Home & Movie Grid
![CineVerse Home View](./docs/screenshots/home.png)

### Live Autocomplete Search
![CineVerse Autocomplete Suggestions](./docs/screenshots/autocomplete.png)

### Movie Details Modal
![CineVerse Movie Details Modal](./docs/screenshots/movie-modal.png)

## Features

- **Instant Movie Search**: Search movies, series, and episodes with a responsive grid layout and a curated default view (`Batman`).
- **Debounced Autocomplete**: Live search suggestions appear after 3+ characters and dismiss cleanly on selection, `Escape`, or clicking outside.
- **Movie Details Modal**: Click any movie card to view its poster, IMDb rating, release year, runtime, genre, plot summary, director, cast, and awards (close with the button, backdrop click, or `Escape`).
- **Resilient Media & Error Handling**: Displays loading spinners, clear API error messages, and an inline SVG fallback when a poster is missing or fails to load.
- **Responsive Dark UI**: Mobile-first dark interface styled with Tailwind CSS.

## Tech Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **API**: OMDb REST API
- **Linting**: ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A free [OMDb API key](https://www.omdbapi.com/apikey.aspx)

### Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Saty-am21-04/CineVerse.git
   cd CineVerse
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file from the template:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Open `.env` and add your OMDb API key:

   ```env
   VITE_OMDB_API_KEY=your_omdb_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
cine-verse/
├── docs/
│   └── screenshots/          # README screenshots
├── public/
│   ├── _redirects            # SPA fallback rule for static hosts (e.g. Netlify)
│   └── favicon.svg           # App icon
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx     # Movie grid card component
│   │   └── MovieModal.jsx    # Detailed movie info modal
│   ├── hooks/
│   │   └── useMovieSearch.js # OMDb search, suggestions, and detail fetching hook
│   ├── utils/
│   │   └── poster.js         # Poster URL and fallback SVG helpers
│   ├── App.jsx               # Main application layout and search UI
│   ├── index.css             # Tailwind CSS directives
│   └── main.jsx              # React root entry point
├── .env.example              # Environment variable template
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML entry template
├── package.json              # Dependencies and npm scripts
├── tailwind.config.js        # Tailwind CSS configuration
└── vite.config.js            # Vite configuration
```

## Deployment (Render Static Site)

CineVerse is deployed on Render at [https://cineverse-vha5.onrender.com](https://cineverse-vha5.onrender.com).

To deploy your own instance on Render:

1. Create a **New Static Site** and connect this GitHub repository.
2. Set **Build Command** to `npm ci && npm run build` and **Publish Directory** to `dist`.
3. Add the environment variable `VITE_OMDB_API_KEY` with your OMDb API key.
4. *(Optional for SPA routing)* Under **Redirects/Rewrites**, add a rewrite rule from `/*` to `/index.html`.

> **Note**: Because this is a client-side Vite app, `VITE_OMDB_API_KEY` is embedded at build time. Trigger a fresh build if you change the environment variable.
