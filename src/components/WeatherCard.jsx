function WeatherCard({ weather }) {
  return (
    <div className="bg-white rounded-2xl 
    shadow-xl p-6 text-center w-full">

      {/* City and Country */}
      <h2 className="text-2xl font-bold 
      text-gray-800 mb-1">
        📍 {weather.name}, {weather.sys.country}
      </h2>

      {/* Date */}
      <p className="text-gray-400 text-sm mb-4">
        {new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}
      </p>

      {/* Weather Icon */}
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
        className="w-24 h-24 mx-auto"
      />

      {/* Temperature */}
      <p className="text-6xl font-bold 
      text-blue-500 my-2">
        {Math.round(weather.main.temp)}°C
      </p>

      {/* Condition */}
      <p className="text-gray-500 text-lg 
      capitalize mb-6">
        {weather.weather[0].description}
      </p>

      {/* Details Grid */}
      <div className="grid grid-cols-3 gap-3">

        <div className="bg-blue-50 
        rounded-xl p-3">
          <p className="text-xs text-gray-400 
          mb-1">💧 Humidity</p>
          <p className="text-lg font-bold 
          text-blue-600">
            {weather.main.humidity}%
          </p>
        </div>

        <div className="bg-blue-50 
        rounded-xl p-3">
          <p className="text-xs text-gray-400 
          mb-1">💨 Wind</p>
          <p className="text-lg font-bold 
          text-blue-600">
            {weather.wind.speed} m/s
          </p>
        </div>

        <div className="bg-blue-50 
        rounded-xl p-3">
          <p className="text-xs text-gray-400 
          mb-1">🌡️ Feels like</p>
          <p className="text-lg font-bold 
          text-blue-600">
            {Math.round(weather.main.feels_like)}°C
          </p>
        </div>

      </div>

      {/* Min Max */}
      <div className="flex justify-center 
      gap-6 mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-500">
          ⬇️ Min: <span className="font-bold 
          text-blue-500">
            {Math.round(weather.main.temp_min)}°C
          </span>
        </p>
        <p className="text-sm text-gray-500">
          ⬆️ Max: <span className="font-bold 
          text-blue-500">
            {Math.round(weather.main.temp_max)}°C
          </span>
        </p>
      </div>

    </div>
  )
}

export default WeatherCard