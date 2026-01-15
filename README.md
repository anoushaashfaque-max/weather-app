## ClimateCast – Weather Forecast App

ClimateCast is a modern, responsive weather application built with **React + Vite**.  
Users can search weather by city name, view current conditions, see a 5‑day forecast, and switch between **light/dark mode** and **Celsius/Fahrenheit**.

---

## 🚀 Features

- **City-based weather search** – Search any city worldwide using OpenWeather API  
- **Current weather details**:
  - Temperature (°C / °F)
  - Weather condition (Sunny, Rainy, Cloudy, etc.)
  - Humidity
  - Wind speed
- **5‑Day forecast** – Compact daily forecast with icons and min/max temperature  
- **Unit toggle** – Switch between **Celsius ↔ Fahrenheit**  
- **Dark / Light mode** – Beautiful theme toggle with smooth transitions  
- **Real-time date & time** – Live clock shown in the header  
- **Refresh button** – Reload latest weather for the last searched city  
- **Responsive UI** – Optimized for desktop and mobile  
- **Proper error handling** – Invalid city, no internet, and API errors handled gracefully

---

## 🛠 Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Custom CSS (glassmorphism, gradients, animations)
- **Weather API**: OpenWeather (Current Weather + 5‑Day / 3‑hour Forecast)

---

## 📦 Project Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

By default, Vite runs on `http://localhost:5173` (or the port shown in your terminal).

---

## ⚙️ Environment / API Key

This project uses the **OpenWeather API**.  
In the code, the API key is currently hard-coded inside `WeatherApp.jsx`:

- File: `src/Components/WeatherApp/WeatherApp.jsx`
- Look for the URL:
  - `https://api.openweathermap.org/data/2.5/weather?...&appid=YOUR_API_KEY`
  - `https://api.openweathermap.org/data/2.5/forecast?...&appid=YOUR_API_KEY`

For a production portfolio:
- Move the API key to an environment variable (e.g. `.env` → `VITE_WEATHER_API_KEY`)
- Replace the hard-coded key with `import.meta.env.VITE_WEATHER_API_KEY`

---

## 🧩 Main Components

- `src/App.jsx`  
  - Root component that renders the `WeatherApp`.

- `src/Components/WeatherApp/WeatherApp.jsx`  
  - Core logic:
    - Handles city input, search, refresh
    - Manages state for current weather, forecast, loading, error, units, dark mode
    - Renders current weather card and 5‑day forecast

- `src/Components/WeatherApp/WeatherApp.css`  
  - All styling for:
    - Background gradients & animations
    - Glassmorphism card
    - Inputs, buttons, error states
    - Dark / light theme
    - 5‑day forecast layout

---

## ✅ How to Use (User Flow)

1. Open the app in your browser.  
2. Enter a **city name** in the input field.  
3. Click **Search** (or press `Enter`).  
4. App shows:
   - Current temperature, condition, humidity, wind
   - 5‑day forecast below the main card  
5. Use:
   - **Unit toggle** button to switch °C / °F  
   - **Dark/Light toggle** to change theme  
   - **Refresh** button to reload latest data for the last city  

If something goes wrong (wrong city / no internet), a clear error message is displayed.

---

## 📱 Responsive Design

- Layout is optimized for:
  - Desktop screens
  - Tablets
  - Mobile devices  
- Scroll is enabled with a fixed gradient background for a smooth experience.

---

## 🔮 Possible Future Improvements

- Use geolocation to show **current location weather**  
- Add **7‑day forecast** with charts  
- Add **saved cities / favorites**  
- Add **language selection**  

---

## 📄 License

This project is for **learning / portfolio** purposes.  
You can customize and reuse the structure and UI for your own weather projects.



