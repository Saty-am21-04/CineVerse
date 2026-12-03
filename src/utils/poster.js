export const FALLBACK_POSTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" fill="none">
      <rect width="300" height="450" fill="#1f2937"/>
      <rect x="24" y="24" width="252" height="402" rx="12" stroke="#374151" stroke-width="2"/>
      <path d="M110 185h80v60h-80z" stroke="#6b7280" stroke-width="4" fill="none"/>
      <circle cx="132" cy="205" r="7" fill="#6b7280"/>
      <path d="M114 240l26-24 18 16 14-12 14 20" stroke="#6b7280" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="150" y="280" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="16" font-weight="600">No Poster</text>
    </svg>`
  );

export const getPosterUrl = (poster) =>
  poster && poster !== "N/A" ? poster : FALLBACK_POSTER;

export const handlePosterError = (event) => {
  if (event.currentTarget.src !== FALLBACK_POSTER) {
    event.currentTarget.src = FALLBACK_POSTER;
  }
};
