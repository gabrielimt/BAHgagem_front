import { useEffect, useRef, useState } from 'react'
import { ArrowDownWideNarrow, ChevronDown } from 'lucide-react'
import './Ordenacao.css'

const opcoes = [
  { valor: 'padrao', rotulo: 'Padrão' },
  { valor: 'nome-az', rotulo: 'Nome (A–Z)' },
  { valor: 'nome-za', rotulo: 'Nome (Z–A)' },
  { valor: 'categoria', rotulo: 'Categoria' },
]

export default function Ordenacao({ selecionada, aoSelecionar }) {
  const [aberto, setAberto] = useState(false)
  const ordenacaoRef = useRef(null)
  const opcaoAtual = opcoes.find((opcao) => opcao.valor === selecionada) ?? opcoes[0]

  useEffect(() => {
    function fecharAoClicarFora(event) {
      if (ordenacaoRef.current && !ordenacaoRef.current.contains(event.target)) setAberto(false)
    }

    function fecharComEscape(event) {
      if (event.key === 'Escape') setAberto(false)
    }

    document.addEventListener('mousedown', fecharAoClicarFora)
    document.addEventListener('keydown', fecharComEscape)
    return () => {
      document.removeEventListener('mousedown', fecharAoClicarFora)
      document.removeEventListener('keydown', fecharComEscape)
    }
  }, [])

  function selecionarOpcao(valor) {
    aoSelecionar(valor)
    setAberto(false)
  }

  return (
    <div className="catalog-sort" ref={ordenacaoRef}>
      <button
        className={`catalog-sort-trigger${aberto ? ' is-open' : ''}`}
        type="button"
        aria-expanded={aberto}
        aria-controls="catalog-sort-menu"
        onClick={() => setAberto((estadoAtual) => !estadoAtual)}
      >
        <ArrowDownWideNarrow size={18} aria-hidden="true" />
        <span className="catalog-sort-trigger-label">Ordenar</span>
        <ChevronDown className="catalog-sort-chevron" size={16} aria-hidden="true" />
      </button>

      {aberto && (
        <div className="catalog-sort-menu" id="catalog-sort-menu">
          <fieldset className="catalog-sort-options">
            <legend>Ordenar por</legend>
            {opcoes.map((opcao) => (
              <label className="catalog-sort-option" key={opcao.valor}>
                <input
                  type="radio"
                  name="catalog-sort"
                  value={opcao.valor}
                  checked={selecionada === opcao.valor}
                  onChange={() => selecionarOpcao(opcao.valor)}
                />
                <span>{opcao.rotulo}</span>
                {selecionada === opcao.valor && <span className="catalog-sort-current">Selecionado</span>}
              </label>
            ))}
          </fieldset>
          <span className="sr-only">Ordenação atual: {opcaoAtual.rotulo}</span>
        </div>
      )}
    </div>
  )
}
