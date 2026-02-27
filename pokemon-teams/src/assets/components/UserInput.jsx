import React from 'react'
import axios from 'axios'
import { useState } from 'react'

export default function UserInput({ addData }) {

    const [pokeName, setPokeName]= useState("pikachu")
    

    const fetchData = async () => {
      let url = `https://pokeapi.co/api/v2/pokemon/${pokeName}`
      let response = await axios.get(url)
      addData(response.data)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        fetchData()
    }

    return (
    <div className='p-8'>
        <form className='space-x-7' onSubmit={()=> handleSubmit(event)}>
            <input className='border-black border border-4 rounded bg-red-200 p-1'
                type="text" 
                name = "name"
         q         placeholder = "enter pokemon name"
                value={pokeName}
                onChange = {(evt) => setPokeName(evt.target.value)}
            />
            <input className='border-black text-red-900 border border-4 rounded bg-cyan-500 p-1' type= "submit"/> 
        </form>
    </div>
  )
}
