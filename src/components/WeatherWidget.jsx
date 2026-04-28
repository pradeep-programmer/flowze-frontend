import { useWeather } from "../context/WeatherContext";

const WeatherWidget = () => {
  const { weather, theme, themeConfig } = useWeather();

  if (!weather) return null;

  const weatherEmojis = {
    Clear: "☀️", Clouds: "☁️", Rain: "🌧️",
    Drizzle: "🌦️", Thunderstorm: "⛈️",
    Snow: "❄️", Mist: "🌫️", default: "🌤️"
  };

  const emoji = weatherEmojis[weather.condition] || weatherEmojis.default;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "8px",
      padding: "6px 14px",
      backgroundColor: `${themeConfig.primary}20`,
      border: `1px solid ${themeConfig.primary}40`,
      borderRadius: "20px", fontSize: "13px"
    }}>
      <span>{emoji}</span>
      <span style={{ color: "white", fontWeight: "600" }}>
        {weather.temp}°C
      </span>
      <span style={{ color: "#a0aec0" }}>{weather.city}</span>
    </div>
  );
};

export default WeatherWidget;