import {  onAuthStateChanged } from "firebase/auth";
 import { Auth } from "../utils/Firebase";
import {  useNavigate } from "react-router-dom"
 
import { useEffect } from "react"
import { useDispatch } from "react-redux";
import { addUser,   } from "../utils/UserSlice";
 

const Body = () => {
  const despech=useDispatch()
  const navigate=useNavigate()
 
 
  useEffect(()=>{

onAuthStateChanged(Auth, (user) => {
  if (user) {
         const{uid,email,displayname,photourl } = user.uid;
        despech(addUser({
          displayname:displayname,
          email:email,
          photourl:photourl,
          uid
        }))
 
navigate('/browser')
 
  } else {
 
    navigate('/login')
 
   
  }
});
  },[])
  return (
    <>
    </>
  )
}

export default Body
