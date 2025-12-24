// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const error = document.getElementById('error');

// Elements to update
const cityName = document.getElementById('cityName');
const currentTime = document.getElementById('currentTime');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');

// Get geolocation for city
async function getCoordinates(city) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
    const data = await response.json();
    if (data.results && data.results.length > 0) {
        return {
            lat: data.results[0].latitude,
            lon: data.results[0].longitude,
            name: data.results[0].name
        };
    }
    throw new Error('City not found');
}

// Fetch weather data
async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`;
    const response = await fetch(url);
    const data = await response.json();
    return data.current;
}

// Get weather icon
function getWeatherIcon(code) {
    const icons = {
        0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
        51: '🌦️', 53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '⛈️',
        71: '🌨️', 73: '🌨️', 75: '❄️', 80: '🌦️', 95: '⛈️'
    };
    return icons[code] || '🌤️';
}

// Update UI
function updateWeather(data, city) {
    cityName.textContent = city;
    currentTime.textContent = new Date().toLocaleString('en-IN', { 
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone 
    });
    temperature.textContent = `${Math.round(data.temperature_2m)}°C`;
    description.textContent = 'Clear sky'; // Simplified for demo
    weatherIcon.textContent = getWeatherIcon(data.weather_code);
    humidity.textContent = `${data.relative_humidity_2m}%`;
    windSpeed.textContent = `${Math.round(data.wind_speed_10m)} km/h`;
    feelsLike.textContent = `${Math.round(data.apparent_temperature)}°C`;
}

// Show/hide elements
function showLoading() {
    loading.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    error.classList.add('hidden');
}

function showError() {
    error.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    loading.classList.add('hidden');
}

function showWeather() {
    weatherCard.classList.remove('hidden');
    loading.classList.add('hidden');
    error.classList.add('hidden');
}

// Main search function
async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) return;

    showLoading();
    
    try {
        const coords = await getCoordinates(city);
        const weather = await getWeather(coords.lat, coords.lon);
        updateWeather(weather, coords.name);
        showWeather();
    } catch (err) {
        console.error(err);
        showError();
    }
}

// Event Listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});

// Load Muzaffarpur weather on start
window.addEventListener('load', () => searchWeather());
