import { useEffect, useState } from "react"
import axios from "axios"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';


const CharacterPage = () => {
    const [characterData, setCharacterData] = useState()
    useEffect(fetchData(),[characterData])
    
    async function fetchData(){
        let url = "https://rickandmortyapi.com/api/character/"
        let response = await axios.get(url)
        return setCharacterData(response.data.results)
    }
    


    return (
        <>
           {/* <form>
                <InputGroup className="mb-3">
                    <InputGroup.Text 
                        id="inputGroup-sizing-default"
                        value={characterData}
                        onChange={(e)=>{setCharacterData}}
                        >
                        Search Character
                    </InputGroup.Text>
                    <Form.Control
                        aria-label="Default"
                        aria-describedby="inputGroup-sizing-default"
                    />
                </InputGroup>
            </form> */}
            {characterData? 
                characterData.map((character)=>(
                    <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={character.image} />
                        <Card.Body>
                            <Card.Title>Name :{character.name}</Card.Title>
                            <Card.Text>
                                Status: {character.status}
                            </Card.Text>
                            <Button variant="primary">Origin Planet: {character.origin.name} <br></br> {character.origin.url}</Button>
                        </Card.Body>
                    </Card>
                ))
                :null
            }
            <Button variant="primary">Last Page</Button>
            <Button variant="success"
            onClick={fetchData()}
            >Next Page</Button>


        </>
    )
}

export default CharacterPage