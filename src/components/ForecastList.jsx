import { getWeatherInfo } from "../utils/weatherCodes";

export default function ForecastList({ daily, unit }) {
  const tempSymbol = unit === "celsius" ? "°C" : "°F";

  const formatDay = (dateStr, index) => {
    if (index === 0) return "Today";
    const date = new Date(`${dateStr}T00:00:00`);
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <section className="forecast-section">
      <h3 className="section-heading">5-Day Forecast</h3>
      <div className="forecast-grid">
        {daily.time.map((dateStr, idx) => {
          const { label, icon } = getWeatherInfo(daily.weather_code[idx]);
          return (
            <div key={dateStr} className="forecast-card">
              <span className="forecast-day">{formatDay(dateStr, idx)}</span>
              <span className="forecast-icon" role="img" aria-label={label}>
                {icon}
              </span>
              <span className="forecast-label">{label}</span>
              <div className="forecast-temps">
                <span className="temp-max">
                  {Math.round(daily.temperature_2m_max[idx])}
                  {tempSymbol}
                </span>
                <span className="temp-min">
                  {Math.round(daily.temperature_2m_min[idx])}
                  {tempSymbol}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}