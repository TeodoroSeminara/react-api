export default function CardActress(props) {
    const { actress } = props
    return (
        <div className="card-container border col-4">
            <img src={actress.image} alt={actress.name} className="card-img-top" />
            <div className="card-body">
                <h5 className="card-title">Nome: {actress.name}</h5>
                <p className="card-text">Biografia: {actress.biography}</p>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item age">Anno di nascita: {actress.birth_year}</li>
                <li className="list-group-item nationality">Nazionalità: {actress.nationality}</li>
                <li className="list-group-item awards">Premi: {actress.awards}</li>
                <li className="list-group-item films">Film miglori: {actress.most_famous_movies}</li>
            </ul>
        </div>
    )
}