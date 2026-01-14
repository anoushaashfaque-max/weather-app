import React, { useState, useEffect } from 'react'
import "./WeatherApp.css";

const WeatherApp = () => {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [forecastLoading, setForecastLoading] = useState(false);
    const [error, setError] = useState(null);
    const [unit, setUnit] = useState('C'); // 'C' for Celsius, 'F' for Fahrenheit
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [lastSearchedCity, setLastSearchedCity] = useState('');
    const [darkMode, setDarkMode] = useState(false);

    // Update date and time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Apply dark mode class to body
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [darkMode]);

    const handleCity = (e) => {
        setCity(e.target.value);
        setError(null);
    }

    const convertTemperature = (temp) => {
        if (unit === 'F') {
            return Math.round((temp * 9/5) + 32);
        }
        return Math.round(temp);
    }

    const fetchWeather = async (cityName) => {
        if (!cityName || !cityName.trim()) return;
        
        setLoading(true);
        setError(null);
        const API_Key = import.meta.env.VITE_WEATHER_API_KEY;
        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName.trim()}&appid=${API_Key}&units=metric`;
        try {
            const response = await fetch(URL);
            
            // Check if response is ok
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (data.cod === 200 || data.cod === "200") {
                setWeather(data);
                setError(null);
                setLastSearchedCity(cityName.trim());
                // Fetch forecast when weather is loaded
                fetchForecast(cityName.trim());
            } else {
                setError(data.message || "City not found! Please check the city name and try again.");
                setWeather(null);
                setForecast(null);
            }
        } catch (error) {
            console.log("Fetch Error", error);
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                setError("No internet connection. Please check your network and try again.");
            } else if (error.message.includes('HTTP error')) {
                setError("Unable to fetch weather data. Please try again later.");
            } else {
                setError("Failed to fetch weather data. Please try again.");
            }
            setWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    }

    const fetchForecast = async (cityName) => {
        if (!cityName || !cityName.trim()) return;
        
        setForecastLoading(true);
        const URL = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName.trim()}&appid=${'c5d50ddddd1c3ea7491cf1a0ee460667'}&units=metric`;
        try {
            const response = await fetch(URL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.cod === "200") {
                // Get 5 days forecast (40 items, 8 per day, so we take every 8th item)
                const dailyForecast = [];
                for (let i = 0; i < data.list.length; i += 8) {
                    if (dailyForecast.length < 5) {
                        dailyForecast.push(data.list[i]);
                    }
                }
                setForecast(dailyForecast);
            }
        } catch (error) {
            console.log("Forecast Error", error);
            setForecast(null);
        } finally {
            setForecastLoading(false);
        }
    }

    const handleWeatherChange = async () => {
        if (!city.trim()) {
            setError("Please enter a city name.");
            return;
        }
        await fetchWeather(city);
        setCity('');
    }

    const handleRefresh = () => {
        if (lastSearchedCity) {
            fetchWeather(lastSearchedCity);
        } else if (weather && weather.name) {
            fetchWeather(weather.name);
        } else {
            setError("No city to refresh. Please search for a city first.");
        }
    }

    const toggleUnit = () => {
        setUnit(unit === 'C' ? 'F' : 'C');
    }

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const options = { weekday: 'short', day: 'numeric', month: 'short' };
        return date.toLocaleDateString('en-US', options);
    }

    const formatDateTime = (date) => {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        return date.toLocaleDateString('en-US', options);
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && city.trim()) {
            handleWeatherChange();
        }
    }


    return (
        <div className={`weather-app ${darkMode ? 'dark-mode' : ''}`}>
            <div className='weather-container'>
                <div className='weather-header'>
                    <div className='header-top'>
                        <h1 className='app-title'>
                            <span className='weather-icon'>🌦️</span>
                            ClimateCast
                        </h1>
                        <button onClick={toggleDarkMode} className='dark-mode-toggle' title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
                            {darkMode ? (
                                <span className="toggle-icon">☀️</span>
                            ) : (
                                <span className="toggle-icon">🌙</span>
                            )}
                        </button>
                    </div>
                    <p className='app-subtitle'>Real-time weather forecasts & updates</p>
                    <div className='datetime-display'>
                        <span className='date-time'>{formatDateTime(currentDateTime)}</span>
                    </div>
                </div>

                <div className='search-section'>
                    <div className='input-wrapper'>
                        <input
                            type="text"
                            placeholder='Enter city name...'
                            value={city}
                            onChange={handleCity}
                            onKeyPress={handleKeyPress}
                            className='city-input'
                        />
                        <button
                            disabled={!city.trim() || loading}
                            onClick={handleWeatherChange}
                            className='search-btn'
                        >
                            {loading ? (
                                <span className='loading-spinner'></span>
                            ) : (
                                <span>🔍 Search</span>
                            )}
                        </button>
                    </div>
                </div>

                {loading && (
                    <div className='loading-container'>
                        <div className='loader'></div>
                        <p className='loading-text'>Fetching weather data...</p>
                    </div>
                )}

                {error && !loading && (
                    <div className='error-container'>
                        <div className='error-icon'>⚠️</div>
                        <p className='error-message'>{error}</p>
                    </div>
                )}

                {!loading && weather && (weather.cod === 200 || weather.cod === "200") && (
                    <div className="weather-info">
                        <div className='weather-actions'>
                            <button onClick={handleRefresh} className='refresh-btn' title="Refresh weather">
                                🔄 Refresh
                            </button>
                            <button onClick={toggleUnit} className='unit-toggle-btn' title="Toggle temperature unit">
                                {unit === 'C' ? '°C' : '°F'}
                            </button>
                        </div>
                        
                        <div className='weather-main'>
                            <div className='location-section'>
                                <h2 className='city-name'>{weather.name}</h2>
                                <p className='country'>{weather.sys.country}</p>
                            </div>
                            
                            <div className='temperature-section'>
                                <img
                                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                                    alt={weather.weather[0].main}
                                    className='weather-icon-img'
                                />
                                <div className='temp-display'>
                                    <span className='temperature'>
                                        {convertTemperature(weather.main.temp)}°{unit}
                                    </span>
                                    <span className='weather-desc'>{weather.weather[0].description}</span>
                                </div>
                            </div>

                            <div className='feels-like'>
                                Feels like {convertTemperature(weather.main.feels_like)}°{unit}
                            </div>
                        </div>

                        <div className='weather-details'>
                            <div className='detail-card'>
                                <div className='detail-icon'>💧</div>
                                <div className='detail-info'>
                                    <span className='detail-label'>Humidity</span>
                                    <span className='detail-value'>{weather.main.humidity}%</span>
                                </div>
                            </div>

                            <div className='detail-card'>
                                <div className='detail-icon'>💨</div>
                                <div className='detail-info'>
                                    <span className='detail-label'>Wind Speed</span>
                                    <span className='detail-value'>{weather.wind.speed} m/s</span>
                                </div>
                            </div>
                        </div>

                        {/* 5-Day Forecast */}
                        {forecast && forecast.length > 0 && (
                            <div className='forecast-section'>
                                <h3 className='forecast-title'>5-Day Forecast</h3>
                                {forecastLoading && (
                                    <div className='forecast-loading'>Loading forecast...</div>
                                )}
                                <div className='forecast-list'>
                                    {forecast.map((item, index) => (
                                        <div key={index} className='forecast-item'>
                                            <div className='forecast-date'>{formatDate(item.dt_txt)}</div>
                                            <div className='forecast-icon'>
                                                <img
                                                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                                    alt={item.weather[0].main}
                                                />
                                            </div>
                                            <div className='forecast-temp'>
                                                <span className='forecast-temp-high'>{convertTemperature(item.main.temp_max)}°</span>
                                                <span className='forecast-temp-low'>/{convertTemperature(item.main.temp_min)}°</span>
                                            </div>
                                            <div className='forecast-desc'>{item.weather[0].description}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default WeatherApp;