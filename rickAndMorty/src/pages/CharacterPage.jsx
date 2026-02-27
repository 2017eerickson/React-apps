import { useEffect, useState } from "react"
import axios from "axios"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import React from "react";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from 'react-router-dom';

const CharacterPage = () => {

    const[nextPage, setNextPage] = useState('')
    // const[prevPage, setPrevPage] = useState('')
    const navigate = useNavigate()
    const {charactersData, setCharactersData,favCharactersData,setFavCharactersData} = useOutletContext()

async function fetchInitialData(){
        let url = `https://rickandmortyapi.com/api/character`
        let response = await axios.get(url)
        setCharactersData(response.data.results)
        // setNextPage(response.data.info['next'] && response.data.info["next"])
    }


    useEffect(()=>{
       fetchInitialData()
    },)


    console.log(favCharactersData)

    const addData = (data) => {
        favCharactersData ?
                favCharactersData.length >= 4 ? alert("Only 4 favoritess aloud, remove one or deal with it.")
                :
                setFavCharactersData([...favCharactersData, data])
            :
            setFavCharactersData([data])
        }

    const rmData = (id) =>{
        setFavCharactersData(favCharactersData.filter((character)=>(
            character.id !== id
        )))
    }


    async function fetchPage(){
        let url = {nextPage}
        let response = await axios.get(url)
        setNextPage(response && response.data.info['next'])
        // setPrevPage(response && response.data.info["prev"])
        setCharactersData(response.data.results)
    }
    
    return (
        <>  
             <Button variant="success"
                onClick={() => fetchPage()}>
                Prev
            </Button>
        
            <Button variant="success"
                onClick={() => fetchPage()}>
                Next
            </Button>

            <div id="cardHolder" className="flex flex-row max-block-fit flex-wrap">
                {charactersData ? 
                    charactersData.map((character)=>(
                        <Card id="card" style={{ width: '50vmin' }} className=" m-2 rounded-4xl border-black">
                        <Card.Img variant="top" className="p-4  bg-blue-200" src={character.image} />
                            <Card.Body className="flex jusity-center flex-col  bg-green-500">
                                <Card.Title>Name: {character.name}</Card.Title>
                                <Card.Text>
                                    Status: {character.status}
                                </Card.Text>
                                <Card.Text>
                                    Origin Planet: {character.origin.name}
                                </Card.Text>
                                <Button 
                                    // key={character.name}
                                    id= {character.name.replaceAll(" ", "")}
                                    variant="info"
                                    onClick={()=>{navigate(
                                        `/characterdetails/${character.id}`
                                    )}}
                                    >
                                    View Details
                                </Button>
                                <Button
                                    id='addfav'
                                    variant="dark"
                                    onClick={()=>{addData(character)}}
                                >
                                    Add to favorites
                                </Button>
                                <Button
                                    id='removefav'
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
        </>
    )
}

export default CharacterPage