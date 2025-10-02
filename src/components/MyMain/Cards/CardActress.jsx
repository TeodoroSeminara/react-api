export default function CardActress(props) {
    const { actress } = props
    return (
        <div className="card-container">
            <div className="img-container">
                <img src={actress.image} alt={actress.name} className="card-img-top" />
            </div>
            <div className="card-body">
                <h5 className="card-title">Nome:{actress.name}</h5>
                <p className="card-text"> <strong>Biografia:</strong> {actress.biography}</p>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item age"><strong>Anno di nascita: </strong> {actress.birth_year}</li>
                <li className="list-group-item nationality"><strong>Nazionalità:</strong> {actress.nationality}</li>
                <li className="list-group-item awards"><strong>Premi:</strong> {actress.awards}</li>
                <li className="list-group-item films"><strong>Film miglori:</strong>{actress.most_famous_movies.join(", ")}</li>
            </ul>
        </div>
    )
}