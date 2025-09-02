function LoadingSpinner() {
  return (
    <div className='bg-violet-500 min-h-dvh grid place-content-center'>
      <div className="flex flex-col items-center gap-4">
        <div className="size-12 border-4 border-white border-t-fuchsia-500 rounded-full animate-spin"></div>
        <span className="text-white font-semibold">Cargando...</span>
      </div>
    </div>
  )
}

export default LoadingSpinner
