import { signOut } from "firebase/auth";
import { Auth } from "../utils/Firebase";
import { useNavigate } from "react-router-dom";
import { removeUser } from "../utils/UserSlice";
import { useSelector, useDispatch } from "react-redux";
import { useNowPlayingMovies } from "../utils/costomhook"
import MainContainer from "./MainContainer";
import Secondary from "./Secondary"
 import { addToggelBar } from "../utils/TogglateSlice";
import Searchbar from "./Searchbar";
import Language from "./Ln";
const Browser = () => {

  useNowPlayingMovies()
  const navigate = useNavigate()
  const disatech = useDispatch()
 
  const user = useSelector((store) => store.user)
  const toggelMenu=useSelector((store)=>store.toggel.searchTo)
const toggelMenubar=()=>{
  disatech(addToggelBar())
}
  const LogoutHandler = () => {


    signOut(Auth).then(() => {
      disatech(removeUser())
      navigate("/login")
    }).catch((error) => {
      // An error happened.
    });
  }
  return (
    <>
  <div className="flex items-center justify-between overflow-x-hidden px-12 py-4 absolute w-full opacity-70">
  {/* Logo Section */}
  <div className="w-48 h-16 mx-12">
    <img
      alt="logo"
      className="h-full w-auto object-contain"
      src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
    />
  </div>
{toggelMenu &&<>
<Searchbar/>
<Language/> </>}
<div className="flex items-center gap-4 ">
    <button 
    onClick={toggelMenubar}
    className="whitespace-nowrap relative w-32 shadow-gray-500 rounded-lg p-2 bg-orange-700 text-white font-medium">
      GPT Search
    </button>
    
    <img
      className="w-10 h-10 rounded-full"
      alt="profile"
      src="https://res.cloudinary.com/ddthlutz4/image/upload/v1753164266/IMG20250615071024_ialxqc.jpg"
    />
    
    <button
      className="bg-red-600 rounded-xl text-white w-24 h-8"
      type="submit"
      onClick={LogoutHandler}
    >
      Logout
    </button>
  </div>

  {/* Right Side - Buttons and Avatar */}
 
</div>

<MainContainer/>
<Secondary/>
    </>

  )
}

export default Browser