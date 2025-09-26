 

const VedioTitle = ({ original_title ,overview ,title}) => {
  return (
    <div className="my-32 px-24 absolute text-white w-screen aspect-video">
      <p className="text-4xl font-bold pb-12">{original_title}</p>
 <p className="text-2xl text-wrap 8 w-5/12 h-40">{overview}</p>
 <p className="text-pretty text-red-600 text-xl">{title}</p>
 <div className="my-6 mx-24 cursor-pointer"> 
  <button className="btn border-t-green-200 w-32 h-12 text-white text-xl rounded-xl mx-4  bg-slate-500 hover:bg-slate-50 hover:text-black">▶️Start</button>
  <button className=" btn border-t-green-200 w-32 h-12 text-white text-xl rounded-xl mx-4  bg-orange-300 font-thin hover:bg-red-500">info</button>
 </div>
    </div>
  )
}

export default VedioTitle