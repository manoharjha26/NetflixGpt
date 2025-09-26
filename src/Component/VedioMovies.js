 

const VedioMovies1 = ({title,moviesList1}) => {
  const data=moviesList1
  
   
  return (
<>
  <div className="p-6">
    {/* Main section title */}
    <h1 className="text-2xl font-bold mb-6">{title}</h1>

    {/* Movie grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-10 gap-2">
      {data?.[0]?.map((item, index) => {
        const { poster_path, title } = item
        return (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg hover:scale-105 transition-transform overflow-hidden"
          >
            <img
              className="w-full h-56 object-cover"
              alt={title}
              src={`https://image.tmdb.org/t/p/w500${poster_path}`}
              loading="lazy"
            />
            <div className="p-2">
              <h2 className="text-sm font-medium text-center truncate">{title}</h2>
            </div>
          </div>
        )
      })}
    </div>
  </div>
</>

  )
}

export default VedioMovies1