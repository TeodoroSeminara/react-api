import { useEffect, useState } from "react"

function MyMain() {
    const [character, setCharacter] = useState([])

    function fetchCharacter() {

        axios.get("https://lanciweb.github.io/demo/api/actresses/").then((res) => {
            setCharacter(res.data)
        }).catch(error => console.log(error));

    }

    useEffect(() => {
        fetchCharacter()
    }, [])

    return (
        <>
            <div>
                {character.map((actress) => (
                    <CardActress
                        key={actress.id}
                        actress={actress}
                    />
                ))}
            </div>

        </>
    )
}

export default MyMain