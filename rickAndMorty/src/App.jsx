
import './App.css'
import Header from "./components/Header"
import {Outlet} from "react-router-dom"

function App() {

  return (
    <>
      <Header/>
      <img className= 'w-lg' src= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFSBVi1w1y2Kbx_d1SOA0qvFGY_S2VHhpDJznUAUFByGJmkgYlEUZ-uMs&s"></img>
       <Outlet/> 
    </>
  )
}

export default App
