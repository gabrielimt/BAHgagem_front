import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import './CardDestino.css'

export default function CardDestino({ destino }) {
  return (
    <article className="destination-card">
      <Link
        className="destination-card-link"
        to={`/destinos/${destino.id}`}
        aria-label={`Conheça ${destino.nome}`}
      >
        <div className="destination-card-image-wrap">
          <img className="destination-card-image" src={destino.imagem} alt={`Paisagem de ${destino.nome}`} />
          <span className="destination-card-category">{destino.categoria}</span>
          <span className="destination-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
        </div>
        <div className="destination-card-content">
          <span className="destination-card-location"><MapPin size={15} aria-hidden="true" />{destino.local}</span>
          <h3>{destino.nome}</h3>
          <p>{destino.descricao}</p>
        </div>
      </Link>
    </article>
  )
}
