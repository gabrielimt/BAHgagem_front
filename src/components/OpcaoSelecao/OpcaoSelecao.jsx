import { Check } from 'lucide-react'
import './OpcaoSelecao.css'

export default function OpcaoSelecao({
  children,
  descricao,
  icone,
  multipla = false,
  onClick,
  selecionada = false,
}) {
  return (
    <button
      aria-pressed={selecionada}
      className={`opcao-selecao${selecionada ? ' opcao-selecao--selecionada' : ''}${icone ? ' opcao-selecao--com-icone' : ''}`}
      onClick={onClick}
      type="button"
    >
      {icone && <span className="opcao-selecao__icone" aria-hidden="true">{icone}</span>}
      <span className="opcao-selecao__texto">
        <span className="opcao-selecao__titulo">{children}</span>
        {descricao && <span className="opcao-selecao__descricao">{descricao}</span>}
      </span>
      <span className={`opcao-selecao__indicador${multipla ? ' opcao-selecao__indicador--quadrado' : ''}`} aria-hidden="true">
        {selecionada && <Check />}
      </span>
    </button>
  )
}
