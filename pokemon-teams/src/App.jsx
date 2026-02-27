import './App.css'
import { useState } from 'react';
import { useEffect } from 'react';
import PokeCard from './assets/components/PokeCard';
import UserInput from './assets/components/UserInput';


function App() {
  const [pokeData, setPokeData] = useState([])

  useEffect(() => {
    console.log(pokeData)
    }, [pokeData])

  const addData = (data)=>{
    setPokeData([...pokeData,data])
  }

  const rmData = (id) => {
    setPokeData(
      pokeData.filter((pokemon)=>(
      pokemon.id != id
      )))
    console.log(pokeData)
  }
    

  return (
    <div className= "bg-yellow-400 shadow-xl/30 md:w-auto w-xl rounded-md mx-auto rounded-4x1 border border-double border-black;" >
      <h1 className='font-stretch-extra-expanded font-bold underline pt-9 text-shadow-lg/30'>Pokemon Teams Assemble !</h1>
      <UserInput
        addData={addData}
      />
        <div id= "container">
          { 
            pokeData.map((pokemon) => (
              <PokeCard
                pokemon = {pokemon}
                rmData = {rmData}
              />
          ))
          }
        
        </div> 

    </div>
  )
}

export default App
