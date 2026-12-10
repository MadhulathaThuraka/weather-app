
import { useState } from 'react'
import './App.css'

type WeatherData = {
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  wind_speed_10m: number
  weather_code: number
}

type ForecastData = {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
}

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  async function testBackend() {
  const response = await fetch('http://localhost:8080/api/weather')
  const data = await response.text()
  alert(data)
}
 
async function handleSearch() {
  if (!city.trim()) {
    setMessage('Please enter a city name')
    return
  }

  setLoading(true)
  setMessage('')
  setWeather(null)
  setForecast(null)

  try {
    const weatherResponse = await fetch(
      `http://localhost:8080/api/weather?city=${encodeURIComponent(city)}`
    )

    if (!weatherResponse.ok) {
      throw new Error('City not found or unable to get weather information')
    }

    const weatherData = await weatherResponse.json()

    setWeather(weatherData.current)
    setForecast(weatherData.daily)
    setMessage(`Weather in ${city}`)
  } catch (error) {
    setMessage(
      error instanceof Error ? error.message : 'Something went wrong'
    )
  } finally {
    setLoading(false)
  }
}


  // Convert weather code into description
  function getWeatherDescription(code: number) {
    if (code === 0) return 'Clear Sky'
    if (code === 1) return 'Mainly Clear'
    if (code === 2) return 'Partly Cloudy'
    if (code === 3) return 'Overcast'
    if (code === 45 || code === 48) return 'Fog'
    if ([51, 53, 55].includes(code)) return 'Drizzle'
    if ([61, 63, 65].includes(code)) return 'Rain'
    if ([71, 73, 75].includes(code)) return 'Snow'
    if ([95, 96, 99].includes(code)) return 'Thunderstorm'

    return 'Unknown Weather'
  }

  // Return weather icon
  function getWeatherIcon(code: number) {
    if (code === 0) return '☀️'
    if (code === 1) return '🌤️'
    if (code === 2) return '⛅'
    if (code === 3) return '☁️'
    if (code === 45 || code === 48) return '🌫️'
    if ([51, 53, 55].includes(code)) return '🌦️'
    if ([61, 63, 65].includes(code)) return '🌧️'
    if ([71, 73, 75].includes(code)) return '❄️'
    if ([95, 96, 99].includes(code)) return '⛈️'

    return '🌡️'
  }

  // Format date into day name
  function getDayName(date: string) {
    return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
      weekday: 'short'
    })
  }

  return (
    <div className="weather-container">
      <h1>Weather App</h1>
      <p>Check the weather in your city</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch()
          }}
        />
      

        <button onClick={handleSearch} disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {message && <h3>{message}</h3>}

      {weather && (
        <>
          {/* Current Weather */}
          <div className="weather-card">
            <h1>{getWeatherIcon(weather.weather_code)}</h1>

            <h2>{weather.temperature_2m} °C</h2>

            <h3>{getWeatherDescription(weather.weather_code)}</h3>

            <p>Feels like: {weather.apparent_temperature} °C</p>
            <p>Humidity: {weather.relative_humidity_2m}%</p>
            <p>Wind speed: {weather.wind_speed_10m} km/h</p>
          </div>

          {/* Five Day Forecast */}
          {forecast && (
            <div className="forecast-section">
              <h2>5-Day Forecast</h2>

              <div className="forecast-container">
                {forecast.time.map((date, index) => (
                  <div className="forecast-card" key={date}>
                    <h3>{getDayName(date)}</h3>

                    <h1>
                      {getWeatherIcon(forecast.weather_code[index])}
                    </h1>

                    <p>
                      {getWeatherDescription(forecast.weather_code[index])}
                    </p>

                    <p>
                      <strong>
                        {forecast.temperature_2m_max[index]}°C
                      </strong>
                      {' / '}
                      {forecast.temperature_2m_min[index]}°C
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App



