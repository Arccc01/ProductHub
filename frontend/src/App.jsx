import MainRoutes from "./routes/MainRoutes"
import Navbar from "./components/Navbar"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { asyncCurrentUser } from "./store/actions/userAction"
import { asyncLoadProducts } from "./store/actions/productAction"

const App = () => {
  
  const dispatch = useDispatch()
  const {productReducer:{product} ,userReducer:{user}} = useSelector((state)=>state)

  useEffect(()=>{
    !user && dispatch(asyncCurrentUser())
  },[user])

  
  
  return (
    <div className="px-[5%] bg-stone-800 w-full min-h-screen text-white  ">
      <Navbar/>
      <MainRoutes/>
    </div>
  )
}

export default App
