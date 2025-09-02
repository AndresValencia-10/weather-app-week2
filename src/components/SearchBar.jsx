import { Search, LocateFixed } from 'lucide-react'

function SearchBar({ searchValue, onChange, onSubmit, onLocate }) {
  return (
    <div className='flex items-center gap-2'>
      <form onSubmit={onSubmit} className='flex items-center gap-2 border border-violet-500 rounded p-2'>
        <Search className='size-5 text-white' />
        <input
          type="text"
          className='w-full outline-0'
          value={searchValue}
          onChange={onChange}
          placeholder='Buscar ciudad...'
        />
      </form>
      <button onClick={onLocate} className='group border border-violet-500 rounded p-2.5 cursor-pointer'>
        <LocateFixed className='size-5 text-white group-hover:text-gray-900 transition-colors duration-300' />
        <span className='hidden'>Geolocalización</span>
      </button>
    </div>
  )
}

export default SearchBar
