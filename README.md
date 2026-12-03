# CineVerse

A responsive movie search and discovery web application built with React, Vite, and Tailwind CSS, powered by the [OMDb API](https://www.omdbapi.com/).

## Features

- **Movie Search**: Search movies, series, and episodes with instant grid results and a default curated start view (`Batman`).
- **Debounced Autocomplete**: Live search suggestions appear after typing 3 or more characters and close on selection, `Escape`, or clicking outside.
- **Movie Details Modal**: Click any movie card to inspect its poster, IMDb rating, release year, runtime, genre, plot summary, director, cast, and awards.
- **Resilient Media & States**: Includes loading indicators, user-friendly API error handling, and an inline SVG fallback when posters are unavailable or fail to load.
- **Responsive Dark UI**: Mobile-first grid layout styled with Tailwind CSS.

## Tech Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **Data Source**: OMDb REST API
- **Linting**: ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A free [OMDb API key](https://www.omdbapi.com/apikey.aspx)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Saty-am21-04/CineVerse.git
   cd CineVerse
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Open `.env` and set your OMDb API key:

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
├── public/
│   ├── _redirects          # SPA fallback rule for static hosting (e.g. Netlify)
│   └── favicon.svg         # App icon
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx   # Movie grid card component
│   │   └── MovieModal.jsx  # Detailed movie info modal
│   ├── hooks/
│   │   └── useMovieSearch.js # OMDb search, suggestions, and detail fetching hook
│   ├── utils/
│   │   └── poster.js       # Poster URL and fallback SVG helpers
│   ├── App.jsx             # Main application layout and search UI
│   ├── index.css           # Tailwind CSS directives
│   └── main.jsx            # React root entry point
├── .env.example            # Environment variable template
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry template
├── package.json            # Dependencies and npm scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.js          # Vite configuration
```

## Deployment

Run `npm run build` to generate the production assets in `dist/`. The included `public/_redirects` file configures SPA fallback routing for platforms like Netlify.

> **Note**: Because this is a client-side Vite app, `VITE_OMDB_API_KEY` is bundled into the client build at build time. Make sure to configure `VITE_OMDB_API_KEY` in your hosting provider's environment variables before building.
