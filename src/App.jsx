import { useState } from "react"
import axios from "axios"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"

function App() {

  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const API_KEY = "56553227e49a9e3caefd13f9e2e6d44d"

  const handleSearch = async (city) => {
    
    if(!city) {
      setError("Please enter a city name!")
      return
    }

    setLoading(true)
    setError("")
    setWeather(null)

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      setWeather(response.data)

    } catch (err) {
      setError("City not found! Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br 
    from-blue-400 to-blue-600 flex flex-col 
    items-center justify-center p-4">

      <h1 className="text-white text-4xl 
      font-bold mb-2">
        🌤️ Weather App
      </h1>

      <p className="text-blue-100 mb-8 text-sm">
        Search any city to get weather info
      </p>

      <div className="w-full max-w-sm">

        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className="text-center py-8">
            <div className="w-12 h-12 border-4 
            border-white border-t-transparent 
            rounded-full animate-spin mx-auto mb-4">
            </div>
            <p className="text-white text-lg">
              Fetching weather...
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border 
          border-red-300 rounded-xl p-4 
          text-center mb-4">
            <p className="text-red-600 font-medium">
              ❌ {error}
            </p>
          </div>
        )}

        {weather && !loading && (
          <WeatherCard weather={weather} />
        )}

      </div>
    </div>
  )
}

export default App