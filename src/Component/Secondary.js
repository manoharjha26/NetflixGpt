 
import VedioMovies1 from './VedioMovies'
import VedioMovies2 from './vedioMovies2'
import VedioMovies3 from './VedioMovies3'
import { useSelector } from 'react-redux'
import {useNowPopularMovies,UpcomingMovies} from "../utils/costomhook"
const Secondary = () => {
  useNowPopularMovies()
UpcomingMovies()
  const moviesList1=useSelector((store)=>store.movies.listAllMovies)
  const moviesList2=useSelector((store)=>store.movies.listPopular)
    const moviesList3=useSelector((store)=>store.movies.listOfUpcomming)
  
  return (
    <div>
       <VedioMovies3 title={" Upcoming movies"} moviesList3={moviesList3}/>
<VedioMovies1 title={"Founy"} moviesList1={moviesList1}/>
<VedioMovies2 title={"horan"} moviesList2={moviesList2}/>




    </div>
  )
}

export default Secondary