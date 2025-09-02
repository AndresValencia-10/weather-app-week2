import { useWeather } from './hooks/useWeather'
import SearchBar from './components/SearchBar'
import LoadingSpinner from './components/LoadingSpinner'
import WeatherDisplay from './components/WeatherDisplay'
import WeatherDetails from './components/WeatherDetails'

function App() {
  const {
    weather,
    loading,
    searchValue,
    setSearchValue,
    handleSubmit,
    getCoords
  } = useWeather()

  if (loading) return <LoadingSpinner />

  return (
    <div className='bg-gradient-to-bl from-amber-400 to-indigo-900 min-h-dvh grid place-content-center'>
      <div className='bg-violet-300/35 p-5 rounded-2xl shadow-xl border-3 border-violet-300 '>
        
        <SearchBar
          searchValue={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSubmit={handleSubmit}
          onLocate={getCoords}
        />

        <div className='mt-4 space-y-4'>
          <WeatherDisplay weather={weather} />

          <WeatherDetails
            wind={weather.wind_speed}
            humidity={weather.humidity}
            clouds={weather.clouds}
          />
        </div>

      </div>
    </div>
  )
}

export default App
