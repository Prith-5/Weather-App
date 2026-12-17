export function getWeatherInfo(code) {
  const weatherMap = {
    0: { label: "Clear Sky", icon: "☀️" },
    1: { label: "Mainly Clear", icon: "🌤️" },
    2: { label: "Partly Cloudy", icon: "⛅" },
    3: { label: "Overcast", icon: "☁️" },
    45: { label: "Foggy", icon: "🌫️" },
    48: { label: "Depositing Rime Fog", icon: "🌫️" },
    51: { label: "Light Drizzle", icon: "🌦️" },
    53: { label: "Moderate Drizzle", icon: "🌦️" },
    55: { label: "Dense Drizzle", icon: "🌧️" },
    61: { label: "Slight Rain", icon: "🌧️" },
    63: { label: "Moderate Rain", icon: "🌧️" },
    65: { label: "Heavy Rain", icon: "⛈️" },
    71: { label: "Slight Snowfall", icon: "🌨️" },
    73: { label: "Moderate Snowfall", icon: "❄️" },
    75: { label: "Heavy Snowfall", icon: "❄️" },
    80: { label: "Slight Rain Showers", icon: "🌦️" },
    81: { label: "Moderate Rain Showers", icon: "🌧️" },
    82: { label: "Violent Rain Showers", icon: "⛈️" },
    95: { label: "Thunderstorm", icon: "⛈️" },
    96: { label: "Thunderstorm with Hail", icon: "⛈️" },
    99: { label: "Severe Thunderstorm", icon: "⛈️" },
  };

  return weatherMap[code] || { label: "Unknown Conditions", icon: "🌡️" };
}