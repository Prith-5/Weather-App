import { getWeatherInfo } from "../utils/weatherCodes";

export default function CurrentWeather({ location, current, unit, onToggleUnit }) {
  const { label, icon } = getWeatherInfo(current.weather_code);
  const tempSymbol = unit === "celsius" ? "°C" : "°F";
  const windUnit = unit === "celsius" ? "km/h" : "mph";

  return (
    <section className="current-card">
      <div className="current-header">
        <div>
          <h2 className="city-title">{location.name}</h2>
          <p className="city-subtitle">
            {[location.admin1, location.country].filter(Boolean).join(", ")}
          </p>
        </div>

        <button
          type="button"
          className="unit-toggle"
          onClick={onToggleUnit}
          title="Switch temperature unit"
        >
          {unit === "celsius" ? "Switch to °F" : "Switch to °C"}
        </button>
      </div>

      <div className="current-main">
        <span className="weather-icon-lg" role="img" aria-label={label}>
          {icon}
        </span>
        <div className="temp-block">
          <span className="current-temp">
            {Math.round(current.temperature_2m)}
            {tempSymbol}
          </span>
          <span className="weather-desc">{label}</span>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-box">
          <span className="metric-label">Feels Like</span>
          <span className="metric-value">
            {Math.round(current.apparent_temperature)}
            {tempSymbol}
          </span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{current.relative_humidity_2m}%</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Wind Speed</span>
          <span className="metric-value">
            {Math.round(current.wind_speed_10m)} {windUnit}
          </span>
        </div>
      </div>
    </section>
  );
}