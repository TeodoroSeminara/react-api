export default function CardActor(props) {
    const { actor } = props
    return (
        <div className="card-container border col-4">
            <img src={actor.image} alt={actor.name} className="card-img-top" />
            <div className="card-body">
                <h5 className="card-title">Nome: {actor.name}</h5>
                <p className="card-text">Biografia: {actor.biography}</p>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item age">Anno di nascita: {actor.birth_year}</li>
                <li className="list-group-item nationality">Nazionalità: {actor.nationality}</li>
                <li className="list-group-item awards">Premi: {actor.awards.join(",")}</li>
                <li className="list-group-item films">Film miglori: {actor.most_famous_movies}</li>
            </ul>
        </div>
    )
}