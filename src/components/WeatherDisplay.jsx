const icons = {
  thunderstorm: '⛈️',
  drizzle: '🌦️',
  rain: '🌧️',
  snow: '❄️',
  atmosphere: '🌫️',
  clear: '☀️',
  clouds: '☁️'
}

const conditionsCodes = {
  thunderstorm: [200, 201, 202, 210, 211, 212, 221, 230, 231, 232],
  drizzle: [300, 301, 302, 310, 311, 312, 313, 314, 321],
  rain: [500, 501, 502, 503, 504, 511, 520, 521, 522, 531],
  snow: [600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622],
  atmosphere: [701, 711, 721, 731, 741, 751, 761, 762, 771, 781],
  clear: [800],
  clouds: [801, 802, 803, 804]
}

function WeatherDisplay({ weather }) {
  const conditionKeys = Object.keys(conditionsCodes)
  const iconsIndex = conditionKeys.find(k => conditionsCodes[k].includes(weather?.iconCode))

  return (
    <>
      <div className='size-28 rounded mx-auto flex items-center justify-center'>
        <span role='img' className='text-7xl'>
          {icons[iconsIndex]}
        </span>
      </div>

      <h2 className='text-5xl font-bold flex items-start justify-center text-white'>
        {weather.temp.toFixed(0)}<span className='text-xl'>°C</span>
      </h2>

      <h3 className='text-2xl font-semibold text-center text-white'>{weather.city}, {weather.country}</h3>
      <p className='text-white text-center'>{weather.description}</p>
    </>
  )
}

export default WeatherDisplay
