import { createContext, useContext, useState, useEffect } from "react";
import { getWeather } from "../services/api";

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weather, setWeather] = useState(null);
  const [theme, setTheme] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    detectLocationAndFetch();
  }, []);

  const detectLocationAndFetch = () => {
    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const apiKey = import.meta.env.VITE_WEATHER_KEY;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
            const response = await fetch(url);
            const data = await response.json();
            processWeather(data);
          } catch (err) {
            fetchByCity("Hyderabad");
          }
          setLoading(false);
        },
        () => {
          fetchByCity("Hyderabad");
          setLoading(false);
        }
      );
    } else {
      fetchByCity("Hyderabad");
      setLoading(false);
    }
  };

  const fetchByCity = async (city) => {
    try {
      const res = await getWeather(city);
      processWeather(res.data);
    } catch (err) {
      console.log("Weather fetch failed");
      setLoading(false);
    }
  };

  const processWeather = (data) => {
    const condition = data.weather?.[0]?.main || data.condition;
    const temp = data.main?.temp || data.temp;
    const hour = new Date().getHours();
    const isNight = hour >= 20 || hour <= 6;

    const weatherInfo = {
      city: data.name || data.city,
      temp: Math.round(temp),
      condition,
      description: data.weather?.[0]?.description || data.description,
      humidity: data.main?.humidity || data.humidity,
      icon: data.weather?.[0]?.icon || data.icon,
      isNight,
    };

    setWeather(weatherInfo);
    setTheme(getTheme(condition, temp, isNight));
  };

  const getTheme = (condition, temp, isNight) => {
    if (isNight) return "night";
    if (condition === "Rain" || condition === "Drizzle" || condition === "Thunderstorm") return "rainy";
    if (condition === "Snow") return "cold";
    if (temp >= 30) return "hot";
    if (temp <= 15) return "cold";
    if (condition === "Clouds") return "cloudy";
    return "sunny";
  };

  const themes = {
    default: {
      primary: "#7c3aed",
      bg: "#0f0f0f",
      heroGradient: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 40%, #2d1b69 100%)",
      emoji: "⚡",
      message: "Welcome to FlowZE!",
      categories: ["Electronics", "Clothing", "Footwear"],
    },
    sunny: {
      primary: "#f59e0b",
      bg: "#0f0a00",
      heroGradient: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #4a2800 100%)",
      emoji: "☀️",
      message: "It's a beautiful sunny day!",
      categories: ["Sports", "Footwear", "Styling"],
      bannerText: "Hot deals for a hot day! 🔥",
    },
    rainy: {
      primary: "#3b82f6",
      bg: "#000a1a",
      heroGradient: "linear-gradient(135deg, #000a1a 0%, #001a2e 40%, #002040 100%)",
      emoji: "🌧️",
      message: "Rainy day? Stay cozy!",
      categories: ["Books", "Decoration", "Supplements"],
      bannerText: "Perfect day to stay in and shop! ☔",
    },
    cold: {
      primary: "#06b6d4",
      bg: "#000d1a",
      heroGradient: "linear-gradient(135deg, #000d1a 0%, #001a2e 40%, #002233 100%)",
      emoji: "❄️",
      message: "Brrr! Stay warm!",
      categories: ["Clothing", "Supplements", "Medicines"],
      bannerText: "Stay warm with our winter collection! 🧥",
    },
    hot: {
      primary: "#ef4444",
      bg: "#1a0000",
      heroGradient: "linear-gradient(135deg, #1a0000 0%, #2d0a00 40%, #3d1000 100%)",
      emoji: "🌡️",
      message: "Stay cool today!",
      categories: ["Electronics", "Sports", "Styling"],
      bannerText: "Beat the heat with amazing deals! 🌡️",
    },
    cloudy: {
      primary: "#8b5cf6",
      bg: "#0a0a0f",
      heroGradient: "linear-gradient(135deg, #0a0a0f 0%, #12121e 40%, #1a1a2e 100%)",
      emoji: "☁️",
      message: "Cloudy skies, bright deals!",
      categories: ["Clothing", "Books", "Decoration"],
      bannerText: "Cloudy day, perfect for shopping! ☁️",
    },
    night: {
      primary: "#6d28d9",
      bg: "#000005",
      heroGradient: "linear-gradient(135deg, #000005 0%, #0a0010 40%, #10001a 100%)",
      emoji: "🌙",
      message: "Late night shopping!",
      categories: ["Books", "Supplements", "Decoration"],
      bannerText: "Midnight deals just for you! 🌙",
    },
  };

  return (
    <WeatherContext.Provider value={{
      weather,
      theme,
      themeConfig: themes[theme] || themes.default,
      loading,
      fetchByCity
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);