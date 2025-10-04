const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual OpenWeatherMap API key
const weatherDisplay = document.getElementById('weatherDisplay');
const errorDisplay = document.getElementById('error');
const cityInput = document.getElementById('cityInput');

// 1. Fetch weather data using fetch and return a Promise
function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    });
}

// 2. Display weather data
function displayWeather(data) {
  errorDisplay.textContent = '';
  weatherDisplay.innerHTML = `
    <h2>${data.name}</h2>
    <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Condition:</strong> ${data.weather[0].description}</p>
  `;
}

// 3. Handle search and caching
async function searchWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  try {
    const data = await fetchWeather(city);
    displayWeather(data);
    localStorage.setItem('lastCity', city);
  } catch (error) {
    errorDisplay.textContent = error.message;
    weatherDisplay.innerHTML = '';
  }
}

// 4. Load last searched city on page refresh
window.onload = async () => {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    cityInput.value = lastCity;
    try {
      const data = await fetchWeather(lastCity);
      displayWeather(data);
    } catch (error) {
      errorDisplay.textContent = error.message;
    }
  }
};

// 5. BONUS: Fetch multiple cities in parallel
async function fetchMultipleCities(cities) {
  try {
    const promises = cities.map(city => fetchWeather(city));
    const results = await Promise.all(promises);
    results.forEach(displayWeather);
  } catch (error) {
    errorDisplay.textContent = "Error fetching one or more cities.";
  }
}
