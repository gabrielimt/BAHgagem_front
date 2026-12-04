import { useState } from 'react'
import CardDestino from '../../components/CardDestino/CardDestino.jsx'
import CarregarMais from '../../components/CarregarMais/CarregarMais.jsx'
import Filtro from '../../components/Filtro/Filtro.jsx'
import Ordenacao from '../../components/Ordenacao/Ordenacao.jsx'
import Pesquisa from '../../components/Pesquisa/Pesquisa.jsx'
import { lugares } from '../../data/lugares.js'
import './Catalogo.css'

const ITENS_INICIAIS = 12
const ITENS_POR_CARREGAMENTO = 12

export default function Catalogo() {
  const categorias = [...new Set(lugares.map((lugar) => lugar.categoria))]
  const contagensPorCategoria = Object.fromEntries(
    categorias.map((categoria) => [
      categoria,
      lugares.filter((lugar) => lugar.categoria === categoria).length,
    ]),
  )
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState([])
  const [busca, setBusca] = useState('')
  const [ordenacao, setOrdenacao] = useState('padrao')
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(ITENS_INICIAIS)
  const lugaresFiltrados = lugares.filter((lugar) => {
    const correspondeCategoria = categoriasSelecionadas.length === 0 || categoriasSelecionadas.includes(lugar.categoria)
    const textoLugar = `${lugar.nome} ${lugar.local} ${lugar.categoria} ${lugar.descricao}`.toLocaleLowerCase('pt-BR')
    const correspondeBusca = textoLugar.includes(busca.trim().toLocaleLowerCase('pt-BR'))
    return correspondeCategoria && correspondeBusca
  })
  const lugaresOrdenados = [...lugaresFiltrados].sort((primeiro, segundo) => {
    if (ordenacao === 'nome-az') return primeiro.nome.localeCompare(segundo.nome, 'pt-BR')
    if (ordenacao === 'nome-za') return segundo.nome.localeCompare(primeiro.nome, 'pt-BR')
    if (ordenacao === 'categoria') {
      return primeiro.categoria.localeCompare(segundo.categoria, 'pt-BR')
        || primeiro.nome.localeCompare(segundo.nome, 'pt-BR')
    }
    return 0
  })
  const lugaresVisiveis = lugaresOrdenados.slice(0, quantidadeVisivel)

  function alternarCategoria(categoria) {
    setCategoriasSelecionadas((selecionadas) => (
      selecionadas.includes(categoria)
        ? selecionadas.filter((item) => item !== categoria)
        : [...selecionadas, categoria]
    ))
  }

  return (
    <main className="catalog-page">
      <div className="catalog-container">
        <header className="catalog-heading">
          <h1>Explore Porto Alegre</h1>
          <p className="catalog-intro">
            Museus, parques, sabores e lugares para manter a rotina ativa. Descubra o que fazer pela cidade.
          </p>
        </header>

        <section className="catalog-results" aria-labelledby="catalog-results-title">
          <div className="catalog-tools">
            <Pesquisa valor={busca} aoAlterar={setBusca} />
            <div className="catalog-actions">
              <Filtro
                opcoes={categorias}
                contagens={contagensPorCategoria}
                selecionadas={categoriasSelecionadas}
                aoAlternar={alternarCategoria}
                aoLimpar={() => setCategoriasSelecionadas([])}
              />
              <Ordenacao selecionada={ordenacao} aoSelecionar={setOrdenacao} />
            </div>
          </div>
          <div className="catalog-results-heading">
            <div>
              <p className="catalog-eyebrow">Inspire-se</p>
              <h2 id="catalog-results-title">Lugares para conhecer</h2>
            </div>
            <span className="catalog-count">{lugaresFiltrados.length} lugares</span>
          </div>

          {lugaresFiltrados.length > 0 ? (
            <div className="catalog-grid">
              {lugaresVisiveis.map((lugar) => (
                <CardDestino key={lugar.id} destino={lugar} />
              ))}
            </div>
          ) : (
            <p className="catalog-no-results">Nenhum lugar encontrado. Tente outra busca ou ajuste os filtros.</p>
          )}
          {lugaresOrdenados.length > quantidadeVisivel && (
            <CarregarMais
              aoCarregar={() => setQuantidadeVisivel((quantidade) => quantidade + ITENS_POR_CARREGAMENTO)}
            />
          )}
        </section>
      </div>
    </main>
  )
}
