 
import Body from "./Component/Body.js"
import { createBrowserRouter,RouterProvider } from "react-router-dom"
 
import Singup from "./Component/Singup.js"
import Login from "./Component/Login.js"
import Browser from "./Component/Browser.js"
 
 const appRouter=createBrowserRouter([{
  path:"/",
  element:<Singup/>
 },{
  path:"/login",
  element:<Login/>

 },{
  path:"/browser",
  element:<Browser/>
 }]) 
 
 
 


const App=()=>{
  return(
    <RouterProvider router={appRouter}>
 
 <Body/>
    </RouterProvider>
  )
}
export default App
