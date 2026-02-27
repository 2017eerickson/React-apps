import React from 'react'
import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';


export default function PokeCard({pokemon, rmData}) {
    
    const [imgSrc , setImgSrc] = useState(pokemon.sprites.front_shiny)

  return (
        <Form className="p-6 bg-yellow-500 m-8 rounded shadow-xl/30  border-8 border-double border-red-900 font-bold  ">
            <Stack className="space-y-2 " direction="horizontal" gap={3}>
                <h3 className='font-stretch-extra-expanded'>{pokemon.name}</h3>
                <img className="rounded bg-yellow size-30" src = {imgSrc}></img>  
                <Button className= "flex flex-col items-center bg-black border-4 border-black p-2  rounded font-bold text-yellow-500"
                    onClick={() => {
                    imgSrc == pokemon.sprites.front_shiny ? setImgSrc(pokemon.sprites.front_default):
                    setImgSrc(pokemon.sprites.front_shiny)
                    }}>Make shiny
                </Button>
                <Button className= "bg-red-600 p-2 rounded" onClick ={()=> {
                    rmData(pokemon.id)
                    console.log(pokemon.id)
                    }}>Remove
                </Button>
            </Stack>
        </Form>

  )
}
