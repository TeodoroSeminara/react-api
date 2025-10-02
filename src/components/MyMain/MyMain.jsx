import { useEffect, useState } from "react"
import CardActress from "./Cards/CardActress";
import CardActor from "./Cards/CardActor";

function MyMain() {
    const [character, setCharacter] = useState([])
    const [characterActor, setCharacterActor] = useState([])

    function fetchCharacter() {

        axios.get("https://lanciweb.github.io/demo/api/actresses/").then((res) => {
            setCharacter(res.data)
        }).catch(error => console.log(error));

    }

    function fetchCharacterActor() {

        axios.get("https://lanciweb.github.io/demo/api/actors/").then((res) => {
            setCharacterActor(res.data)
        }).catch(error => console.log(error));

    }

    useEffect(() => {
        fetchCharacter()
    }, [])

    useEffect(() => {
        fetchCharacterActor()
    }, [])

    return (
        <>
            <div className="container d-flex flex-wrap">
                {character.map((actress) => (
                    <CardActress
                        key={actress.id}
                        actress={actress}
                    />

                ))}
            </div>
            <div className="container d-flex flex-wrap">
                {characterActor.map((actor) => (
                    <CardActor
                        key={actor.id}
                        actor={actor}
                    />


                ))}
            </div>

        </>
    )
}

export default MyMain