 
import VedioTitle from "./VedioTitle"
import VedioTaileor from "./VedioTaileor"
import { useSelector } from "react-redux"
 
const MainContainer = () => {
  // const a=Math.floor(Math.random()*(19-1)+1)
  const moviexx=useSelector((store)=>store?.movies?.listAllMovies[0])
 

 if(!moviexx)return
 

const {original_title,overview,title,id}= moviexx[0]
 
  

 
  return (
    <div> 
      <VedioTitle original_title={original_title} overview={overview} title={title}/> 
    <VedioTaileor id={id}/>
  
    </div>
  )
}

export default MainContainer