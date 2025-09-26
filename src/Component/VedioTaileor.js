  
import { useEffect, useState } from "react"
import {Trailer} from "../utils/contact"
import {addTralior} from "../utils/MovieSlice"
import { useDispatch } from "react-redux"
const VedioTaileor = ({id}) => {
  const[dataA,setdataA]=useState()
  const disatech=useDispatch()
  const dataTrailer=Trailer?.filter((data)=>data.type ==="Trailer")
 disatech(addTralior(dataTrailer))



useEffect(() => {
  const interval = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * 12);
    setdataA(randomIndex);
  }, 30000);

  return () => clearInterval(interval);
}, [dataTrailer]);


const hello = dataTrailer?.[dataA];
const key = hello?.key;
 
        

  return (
    <div className="bg-opacity-10 "> 

      <iframe
      className="w-screen aspect-video"
      src={"https://www.youtube.com/embed/"+key +"?&autoplay=1&mute=1"}title="YouTube video player"  allow="accelerometer;  clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"    ></iframe>
      <div></div>
    </div>
  )
}

export default VedioTaileor