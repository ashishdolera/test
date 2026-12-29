const ADMIN_EMAIL = "ashishdolera@gmail.com";

const MOVIE_POSTERS = {
    "Oppenheimer": "image/oppenheimwe.jpg",
    "Dune: Part Two": "image/dune 2.jpg",
    "Interstellar": "image/intersteller.jpg",
    "Inception": "image/inception.png",
    "RRR": "image/rrr.jpg",
    "Avengers: Doomsday": "image/doomsday.jpg"
};

const DEFAULT_MOVIES = [
    ["Oppenheimer", "Biography | Drama", "3h 00m"],
    ["Dune: Part Two", "Sci-Fi | Adventure", "2h 46m"],
    ["Interstellar", "Sci-Fi | Drama", "2h 49m"],
    ["Inception", "Sci-Fi | Action", "2h 28m"],
    ["Avengers: Doomsday", "Action | Sci-Fi", "2h 55m"],
    ["RRR", "Action | Drama", "3h 07m"],
    ["3 Idiots", "Comedy | Drama", "2h 50m"],
    ["Dangal", "Sport | Drama", "2h 41m"],
    ["12th Fail", "Biography | Drama", "2h 27m"]
].map(([title, genre, length]) => ({
    title,
    genre,
    length,
    image: MOVIE_POSTERS[title] || "",
    times: ["04:00 PM", "07:00 PM", "09:00 PM"]
}));

function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
}
const getMovies = () => load("movies", DEFAULT_MOVIES);
const clean = text => text.replace(/[<>"&]/g, "").trim();

// Original artwork drawn by code, so new movies get a poster too
function poster(title) {
    let n = 0;
    for (const c of title) n = (n * 31 + c.charCodeAt(0)) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420">
<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${n},60%,35%)"/><stop offset="1" stop-color="hsl(${(n + 60) % 360},60%,8%)"/></linearGradient></defs>
<rect width="300" height="420" fill="url(#g)"/>
<circle cx="${70 + n % 160}" cy="140" r="75" fill="hsl(${(n + 40) % 360},80%,65%)" opacity=".85"/>
<path d="M0 300 L90 ${190 + n % 60} L170 280 L230 220 L300 300 V420 H0Z" fill="#000" opacity=".55"/>
<text x="150" y="370" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="${Math.min(34, 440 / title.length)}" fill="#fff4df">${title.toUpperCase()}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
}

function movieCard(m) {
    const link = "booking.html?movie=" + encodeURIComponent(m.title);
    const imgSrc = m.image || MOVIE_POSTERS[m.title] || poster(m.title);
    return `<div class="movie-card-item"><img src="${imgSrc}" alt="${m.title} poster">
<div class="movie-info"><h2>${m.title}</h2><p>${m.genre} | ${m.length}</p><span>SHOWTIMES</span>
<div class="showtimes">${m.times.map(t => `<a class="time-link" href="${link}&time=${encodeURIComponent(t)}">${t}</a>`).join("")}</div>
<a href="${link}">BOOK TICKET</a></div></div>`;
}