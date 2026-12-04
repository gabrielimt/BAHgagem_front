import { ChevronDown } from 'lucide-react'
import './CarregarMais.css'

export default function CarregarMais({ aoCarregar }) {
  return (
    <div className="load-more-wrap">
      <button className="load-more-button" type="button" onClick={aoCarregar}>
        Carregar mais
        <ChevronDown size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
