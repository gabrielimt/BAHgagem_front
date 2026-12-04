import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, SlidersHorizontal } from 'lucide-react'
import './Filtro.css'

export default function Filtro({ opcoes, contagens, selecionadas, aoAlternar, aoLimpar }) {
  const [aberto, setAberto] = useState(false)
  const filtroRef = useRef(null)

  useEffect(() => {
    function fecharAoClicarFora(event) {
      if (filtroRef.current && !filtroRef.current.contains(event.target)) {
        setAberto(false)
      }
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

  return (
    <div className="catalog-filter" ref={filtroRef}>
      <button
        className={`catalog-filter-trigger${aberto ? ' is-open' : ''}`}
        type="button"
        aria-expanded={aberto}
        aria-controls="catalog-filter-menu"
        onClick={() => setAberto((estadoAtual) => !estadoAtual)}
      >
        <SlidersHorizontal size={18} aria-hidden="true" />
        <span>Filtros</span>
        {selecionadas.length > 0 && <span className="catalog-filter-badge">{selecionadas.length}</span>}
        <ChevronDown className="catalog-filter-chevron" size={16} aria-hidden="true" />
      </button>

      {aberto && (
        <div className="catalog-filter-menu" id="catalog-filter-menu">
          <div className="catalog-filter-menu-heading">
            <strong>Categorias</strong>
            {selecionadas.length > 0 && (
              <button className="catalog-filter-clear" type="button" onClick={aoLimpar}>
                Limpar
              </button>
            )}
          </div>
          <div className="catalog-filter-options">
            {opcoes.map((opcao) => {
              const marcado = selecionadas.includes(opcao)
              return (
                <label className="catalog-filter-option" key={opcao}>
                  <input
                    type="checkbox"
                    checked={marcado}
                    onChange={() => aoAlternar(opcao)}
                  />
                  <span className="catalog-filter-checkbox" aria-hidden="true">
                    {marcado && <Check size={14} />}
                  </span>
                  <span>{opcao}</span>
                  <span className="catalog-filter-count">({contagens[opcao] ?? 0})</span>
                </label>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
