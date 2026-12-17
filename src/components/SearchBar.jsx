import { useState } from "react";

const QUICK_CITIES = ["Chennai", "Bengaluru", "Mumbai", "London", "Tokyo"];

export default function SearchBar({ onSearch, disabled }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed);
    setQuery("");
  };

  return (
    <div className="search-section">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search city (e.g., Chennai, New York, Paris)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={disabled}
          aria-label="City name"
        />
        <button type="submit" className="search-btn" disabled={disabled || !query.trim()}>
          Search
        </button>
      </form>

      <div className="quick-cities">
        {QUICK_CITIES.map((cityName) => (
          <button
            key={cityName}
            type="button"
            className="chip-btn"
            onClick={() => onSearch(cityName)}
            disabled={disabled}
          >
            {cityName}
          </button>
        ))}
      </div>
    </div>
  );
}