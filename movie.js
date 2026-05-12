const API_KEY = "671148f295b9e0fd763ae57fe8728a1f";
// Base URLs
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/original";

// Fetch movies and display in the specified container
async function fetchMovies(endpoint, containerId) {
  const response = await fetch(endpoint);
  const data = await response.json();
  const container = document.getElementById(containerId);

  data.results.forEach(movie => {
    if (!movie.poster_path) return;

    const poster = document.createElement("div");
    poster.className = "poster";
    poster.innerHTML = `
      <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}">
    `;
    container.appendChild(poster);
  });
}

// Load a random hero movie for the banner
async function loadHero() {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
  );
  const data = await response.json();

  const movie =
    data.results[Math.floor(Math.random() * data.results.length)];

  document.getElementById("hero").style.backgroundImage =
    `url(${IMG_URL + movie.backdrop_path})`;

  document.getElementById("heroContent").innerHTML = `
    <h1>${movie.title}</h1>
    <p>${movie.overview.substring(0, 200)}...</p>
    <div class="hero-buttons">
      <button class="play-btn">▶ Play</button>
      <button class="info-btn">ℹ More Info</button>
    </div>
  `;
}

// Initialize the page
loadHero();

fetchMovies(
  `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  "trending"
);

fetchMovies(
  `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
  "topRated"
);

fetchMovies(
  `${BASE_URL}/movie/popular?api_key=${API_KEY}`,
  "popular"
);