import { useState,useEffect } from "react"
import axios from "axios"
import Card from 'react-bootstrap/Card';
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";


const Homepage = () => {
    const[searchChar, setSearchChar] = useState(null)
    const[charId, setCharId] = useState(null)
    const[charName, setCharName] = useState('')
    
    const navigate = useNavigate()
    const {charactersData} = useOutletContext()

    async function fetchCharacter(){
        let url = `https://rickandmortyapi.com/api/character/${charId}`
        let response = await axios.get(url)
        setSearchChar(response.data)
        console.log(response.data)

    }
    
    const handleSubmit =(e) =>{
        e.preventDefault()
       
        charactersData.map((character)=>{
            console.log(character.name, charName)
            if (character.name == charName){
                setCharId(character.id)
            }
        })  
        console.log(charId)
        charId && fetchCharacter()

    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <input
                    className="bg-white rounded p-1"
                    type="text"
                    value={charName}
                    onChange={(e) => setCharName(e.target.value)}
                    placeholder="Enter character name"
                    >
                </input>
                <input className="bg-white rounded-e-full m-2 p-1" type="submit"/>     
            </form>

                { searchChar ?
                    <Card style={{ width: '50vmin' }} className=" m-2 rounded-4xl border-black">
                        <Card.Img variant="top" className="p-4  bg-blue-200" src={searchChar.image} />
                        <Card.Body className="flex jusity-center flex-col  bg-green-500">
                            <Card.Title>Name: {searchChar.name}</Card.Title>
                            <Card.Text>
                                Status: {searchChar.status}
                            </Card.Text>
                            <Button 
                                variant="primary"
                                onClick={()=>{navigate(
                                    `/characterdetails/${searchChar.id}`
                                )}}
                                >
                                View Details
                            </Button>
                        </Card.Body>
                    </Card>
                    
                    :null
                }
        </>
    )
}

export default Homepage
