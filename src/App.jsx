import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Chennai");
  const [unit, setUnit] = useState("celsius");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        // 1. Convert city name to latitude & longitude
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=1&language=en&format=json`;

        const geoRes = await fetch(geoUrl, { signal: controller.signal });
        if (!geoRes.ok) {
          throw new Error(`Location service error (HTTP ${geoRes.status}).`);
        }

        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
          throw new Error(`Could not find "${city}". Please check the spelling and try again.`);
        }

        const { name, country, admin1, latitude, longitude } = geoData.results[0];

        // 2. Fetch current conditions and 5-day daily forecast
        const windUnit = unit === "celsius" ? "kmh" : "mph";
        const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=${unit}&wind_speed_unit=${windUnit}&timezone=auto&forecast_days=5`;

        const weatherRes = await fetch(forecastUrl, { signal: controller.signal });
        if (!weatherRes.ok) {
          throw new Error(`Weather API error (HTTP ${weatherRes.status}).`);
        }

        const weatherJson = await weatherRes.json();

        setWeatherData({
          location: { name, country, admin1 },
          current: weatherJson.current,
          daily: weatherJson.daily,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch weather data.");
          setWeatherData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    // Cleanup cancels stale requests if city or unit changes rapidly
    return () => controller.abort();
  }, [city, unit]);

  const handleToggleUnit = () => {
    setUnit((prev) => (prev === "celsius" ? "fahrenheit" : "celsius"));
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="app-header">
          <h1>Weather Forecast</h1>
          <p>Real-time conditions &amp; 5-day outlook</p>
        </header>

        <SearchBar onSearch={(newCity) => setCity(newCity)} disabled={loading} />

        {loading && (
          <div className="status-box">
            <div className="spinner" />
            <p>Fetching weather for {city}...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-banner" role="alert">
            <span>⚠️ {error}</span>
            <button type="button" className="retry-btn" onClick={() => setCity("Chennai")}>
              Reset to Chennai
            </button>
          </div>
        )}

        {weatherData && !loading && !error && (
          <>
            <CurrentWeather
              location={weatherData.location}
              current={weatherData.current}
              unit={unit}
              onToggleUnit={handleToggleUnit}
            />
            <ForecastList daily={weatherData.daily} unit={unit} />
          </>
        )}
      </div>
    </div>
  );
}