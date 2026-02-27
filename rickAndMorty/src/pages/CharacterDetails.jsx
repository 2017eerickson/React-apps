import {  useState, useEffect} from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';

export default function CharactercharactersData() {

    const {id} = useParams()
    const {charactersData,setCharactersData} = useOutletContext()

    useEffect(()=>{
        fetchInitialData()
    },[])

    const fetchInitialData = async () => {
        let url = `https://rickandmortyapi.com/api/character/${id}`
        let response = await axios.get(url)
        setCharactersData(response.data)    
    }
    console.log(charactersData)
    
  return (
    <div id="characterDetails">
        {
        charactersData? 
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={charactersData.image} />
                <Card.Body>
                    <Card.Title>{charactersData.name}</Card.Title>
                    <Card.Text>
                        Species: {charactersData.species}
                    </Card.Text>
                    <Card.Text>
                        Status: {charactersData.status}
                    </Card.Text>
                    <Card.Text>
                        Created: {charactersData.created}
                    </Card.Text>
                </Card.Body>
            </Card>
            :
            null
        }
    </div>
  )
}
