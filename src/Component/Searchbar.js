 
import { useSelector } from 'react-redux'
import { useRef ,useState} from 'react';
const Searchbar = () => {
  const [text,setText]=useState()
  const searchTest=useRef()
  const SearchTextHandle=()=>{
setText(searchTest.current.value)
  }
  const storeSearch = useSelector((store) => (store?.toggle?.searchText));
  console.log("storeSearch 1215", text);

  return (
    <div className='w-9/12 absolute mx-72 z-10'>
      <form 
        className='flex px-48 h-10 rounded-r-xl cursor-pointer' 
        onSubmit={(e) => e.preventDefault()}
      > 
        <input
          type='text'
          ref={searchTest}
          onChange={(e)=>e.target.value}
          className='w-[450px] py-3 bg-white px-6 ronded-l-lg focus:outline-none hover:focus:outline-purple-300'
          placeholder={"which movies would you like to watch"}
        />
        <button 
        className='w-[120px] font-medium text-white text-[20px] bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg rounded-r-lg hover:scale-105 transition-transform' 
        onClinck={SearchTextHandle}>Search</button>
      </form>
    </div>
  )
}

export default Searchbar
