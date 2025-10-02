export default function CardActor(props) {
    const { actor } = props
    return (
        <div className="card-container">
            <div className="img-container">
                <img src={actor.image} alt={actor.name} className="card-img-top" />
            </div>
            <div className="card-body">
                <h5 className="card-title">Nome: {actor.name}</h5>
                <p className="card-text"><strong>Biografia:</strong> {actor.biography}</p>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item age"><strong>Anno di nascita:</strong> {actor.birth_year}</li>
                <li className="list-group-item nationality"><strong>Nazionalità:</strong> {actor.nationality}</li>
                <li className="list-group-item awards"><strong>Premi:</strong> {actor.awards.join(",")}</li>
                <li className="list-group-item films"><strong>Film miglori:</strong> {actor.known_for.join(", ")}</li>
            </ul>
        </div>
    )
}