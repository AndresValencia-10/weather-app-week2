import { Wind, Droplets, Cloud } from 'lucide-react'

function WeatherDetails({ wind, humidity, clouds }) {
  return (
    <ul className='flex items-center justify-evenly gap-2'>
      <li>
        <span className='flex items-center gap-1'>
          <Wind className='size-5 text-white' />
          <span className='text-xs'>
            {wind} <span>km/h</span>
            <span className='block'>Viento</span>
          </span>
        </span>
      </li>
      <li>
        <span className='flex items-center gap-1'>
          <Droplets className='size-5 text-white' />
          <span className='text-xs'>
            {humidity}<span>%</span>
            <span className='block'>Humedad</span>
          </span>
        </span>
      </li>
      <li>
        <span className='flex items-center gap-1'>
          <Cloud className='size-5 text-white' />
          <span className='text-xs'>
            {clouds}<span>%</span>
            <span className='block'>Nubes</span>
          </span>
        </span>
      </li>
    </ul>
  )
}

export default WeatherDetails
