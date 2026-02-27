import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';

export default function FavoriteCharactersPage() {
    const {charactersData,favCharactersData,setFavCharactersData} = useOutletContext()
    const[favCharactersName,setFavCharactersName] = useState(null)
    const navigate = useNavigate()

    const addData = (data) => {
        favCharactersData ?
                favCharactersData.length >= 4 ? alert("Only 4 favoritess aloud, remove one or deal with it.")
                :
                setFavCharactersData([...favCharactersData, data])
            :
            setFavCharactersData({data})
            console.log(favCharactersData)
        }

    const rmData = (id) =>{
        setFavCharactersData(favCharactersData.filter((character)=>(
            character.id !== id

        )))
    }
    //why is favchar an array obj how to change so it renders fav on search?
     const handleSubmit =(e) =>{
        e.preventDefault()

        let favChar = (charactersData.filter((character)=>(
            favCharactersName === character.name.toLowerCase() 

        )))
        
        addData(favChar)
        console.log(favChar)
    }

  return (
    <div className=" min-h-screen m-10">
        <form onSubmit={handleSubmit}>
            <input
                className="bg-white rounded p-1"
                type="text"
                value={favCharactersName}
                onChange={(e) =>  setFavCharactersName(e.target.value)}
                placeholder="Enter character name"
                >
            </input>
            <input className="bg-white rounded-e-full m-2 p-1" type="submit"/>     
        </form>
    <div id='cardHolder' className="flex flex-row max-block-fit flex-wrap">
        {favCharactersData ? 
            favCharactersData.map((character)=>(
                <Card style={{ width: '50vmin' }} className=" m-2 rounded-4xl border-black">
                <Card.Img variant="top" className="p-4  bg-blue-200" src={character.image} />
                    <Card.Body className="flex jusity-center flex-col  bg-green-500">
                        <Card.Title>Name: {character.name}</Card.Title>
                        <Card.Text>
                            Status: {character.status}
                        </Card.Text>
                        <Button 
                            variant="primary"
                            onClick={()=>{navigate(
                                `/characterdetails/${character.id}`
                            )}}
                            >
                            View Details
                        </Button>
                         <Button
                            variant="dark"
                            onClick={()=>{addData(character)}}
                            >
                                Add to favorites
                            </Button>
                            <Button
                            onClick={()=>{rmData(character.id)}}
                            variant="danger"
                            >
                                Delete favorite
                            </Button>
                    </Card.Body>
                </Card>
            ))
            :null
        }
        </div>
    </div>
  )
}
