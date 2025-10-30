import React, { useState, useEffect } from "react";

export default function App() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch("https://wttr.in/?format=j1")
      .then((res) => res.json())
      .then((data) => setWeather(data.current_condition[0]))
      .catch((err) => console.log(err));
  }, []);

  if (!weather) return <h2>Loading weather...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🌤 Weather Display</h1>
      <p>Temperature: <strong>{weather.temp_C}°C</strong></p>
      <p>Feels Like: {weather.FeelsLikeC}°C</p>
      <p>Humidity: {weather.humidity}%</p>
    </div>
  );
}
