import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; 

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [unitImperial, setUnitImperial] = useState(false);
  const [speedKmh, setSpeedKmh] = useState(false);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY; 
  const baseUrl = `https://api.openweathermap.org/data/2.5/weather`;

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await axios.get(`${baseUrl}?q=${city}&units=metric&appid=${apiKey}`);
      setWeather(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('City details not found.');
      } else {
        setError('An issue occurred parsing data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const displayTemp = (celsius) => {
    if (unitImperial) {
      return `${Math.round(celsius * 9 / 5 + 32)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  };

  const displayWind = (ms) => {
    if (speedKmh) {
      return `${(ms * 3.6).toFixed(1)} km/h`;
    }
    return `${ms.toFixed(1)} m/s`;
  };

  return (
    <div className="app-container">
      <div className="particle-container">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="top-controls">
        <button 
          className={`control-btn theme-toggle ${isDarkMode ? 'active' : ''}`} 
          onClick={() => setIsDarkMode(!isDarkMode)}
          title="Toggle Dark Mode"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <button 
          className={`control-btn settings-toggle ${showSettings ? 'active' : ''}`} 
          onClick={() => setShowSettings(!showSettings)}
          title="Adjust Settings"
        >
          ⚙️
        </button>
      </div>

      <div className="weather-card-wrapper">
        <div className={`settings-drawer ${showSettings ? 'open' : ''}`}>
          <h3>Preferences</h3>
          
          <div className="setting-row">
            <span>Temperature Unit</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={unitImperial} 
                onChange={() => setUnitImperial(!unitImperial)} 
              />
              <span className="slider">
                <span className="slider-label left">°C</span>
                <span className="slider-label right">°F</span>
              </span>
            </label>
          </div>

          <div className="setting-row">
            <span>Wind Speed Unit</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={speedKmh} 
                onChange={() => setSpeedKmh(!speedKmh)} 
              />
              <span className="slider">
                <span className="slider-label left">m/s</span>
                <span className="slider-label right">km/h</span>
              </span>
            </label>
          </div>
        </div>

        <h1 className="title">Atmosphere</h1>
        
        <form onSubmit={fetchWeather} className="search-form">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">Go</button>
        </form>

        {loading && <p className="info-text">Gathering data...</p>}
        {error && <p className="error-text">{error}</p>}

        {weather && (
          <div className="weather-display">
            <h2 className="location-title">{weather.name}, {weather.sys.country}</h2>
            
            <div className="temp-display">
              <img 
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
                alt={weather.weather[0].description} 
              />
              <span className="temp-number">{displayTemp(weather.main.temp)}</span>
            </div>

            <p className="weather-desc">{weather.weather[0].description}</p>
            
            <div className="extra-details">
              <div className="detail-block">
                <div className="detail-label">Humidity</div>
                <div className="detail-value">{weather.main.humidity}%</div>
              </div>
              <div className="detail-block">
                <div className="detail-label">Wind</div>
                <div className="detail-value">{displayWind(weather.wind.speed)}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;