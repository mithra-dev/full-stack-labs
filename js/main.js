// js/main.js

// Mark that JS is running, so the CSS can enable the collapsible mobile menu.
document.documentElement.classList.add('js');

/* ---------- Mobile nav toggle ---------- */
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open)); // keeps screen readers in sync
});

/* ---------- Placeholder search form ---------- */
// No backend yet, so stop the page from reloading on submit.
document.querySelector('.search').addEventListener('submit', (e) => {
  e.preventDefault();
});

/* ---------- Weather plugin (Open-Meteo) ---------- */
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=12.9716&longitude=77.5946' +          // central Bangalore
  '&current=temperature_2m,weather_code&timezone=Asia%2FKolkata';

// Simplified mapping of WMO weather codes to readable text
function describe(code) {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code === 45 || code === 48) return 'Foggy';
  if (code >= 51 && code <= 67) return 'Rain or drizzle';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Mixed conditions';
}

async function loadWeather() {
  const temp = document.getElementById('weather-temp');
  const desc = document.getElementById('weather-desc');
  try {
    const res = await fetch(WEATHER_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { current } = await res.json();
    temp.textContent = `${Math.round(current.temperature_2m)}°C`;
    desc.textContent = describe(current.weather_code);
  } catch (err) {
    console.error('Weather failed:', err);
    temp.textContent = '--';
    desc.textContent = 'Weather unavailable right now.';
  }
}

loadWeather();