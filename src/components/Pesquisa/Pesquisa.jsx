import { Search } from 'lucide-react'
import './Pesquisa.css'

export default function Pesquisa({ valor, aoAlterar }) {
  return (
    <label className="catalog-search">
      <Search size={19} aria-hidden="true" />
      <span className="sr-only">Buscar lugares em Porto Alegre</span>
      <input
        type="search"
        placeholder="Busque por lugar, bairro ou atividade"
        value={valor}
        onChange={(event) => aoAlterar(event.target.value)}
      />
    </label>
  )
}
