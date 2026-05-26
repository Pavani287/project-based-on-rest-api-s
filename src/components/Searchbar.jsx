import { useState } from "react"

function SearchBar({ onSearch }) {

  // Stores what user types
  const [city, setCity] = useState("")

  // Runs when Enter key pressed
  const handleKeyPress = (e) => {
    if(e.key === "Enter") {
      onSearch(city)
    }
  }

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={handleKeyPress}
        className="flex-1 px-4 py-2 
        rounded-lg border border-gray-300 
        outline-none text-gray-700
        focus:border-blue-500"
      />
      <button
        onClick={() => onSearch(city)}
        className="bg-blue-500 text-white 
        px-6 py-2 rounded-lg 
        hover:bg-blue-600 cursor-pointer"
      >
        Search
      </button>
    </div>
  )
}

export default SearchBar