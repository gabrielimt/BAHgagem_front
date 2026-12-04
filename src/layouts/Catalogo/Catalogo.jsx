import { useState } from 'react'
import CardDestino from '../../components/CardDestino/CardDestino.jsx'
import CarregarMais from '../../components/CarregarMais/CarregarMais.jsx'
import Filtro from '../../components/Filtro/Filtro.jsx'
import Ordenacao from '../../components/Ordenacao/Ordenacao.jsx'
import Pesquisa from '../../components/Pesquisa/Pesquisa.jsx'
import './Catalogo.css'

const ITENS_INICIAIS = 12
const ITENS_POR_CARREGAMENTO = 12

const lugares = [
  {
    id: 'margs',
    nome: 'Museu de Arte do Rio Grande do Sul',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Museu',
    imagem: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Arte e exposições em um dos espaços culturais da cidade.',
  },
  {
    id: 'parque-farroupilha',
    nome: 'Parque Farroupilha (Redenção)',
    local: 'Farroupilha • Porto Alegre',
    categoria: 'Praça e parque',
    imagem: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Um clássico para passear, descansar e aproveitar o ar livre.',
  },
  {
    id: 'mercado-publico',
    nome: 'Mercado Público Central',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Gastronomia e cultura',
    imagem: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Sabores, compras e tradição em um ponto histórico da capital.',
  },
  {
    id: 'orla-do-guaiba',
    nome: 'Orla do Guaíba',
    local: 'Praia de Belas • Porto Alegre',
    categoria: 'Lazer',
    imagem: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Caminhe à beira do Guaíba e aproveite o pôr do sol.',
  },
  {
    id: 'parcao',
    nome: 'Parque Moinhos de Vento (Parcão)',
    local: 'Moinhos de Vento • Porto Alegre',
    categoria: 'Atividade física',
    imagem: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Pistas e caminhos verdes para caminhar ou correr ao ar livre.',
  },
  {
    id: 'fundacao-ibere-camargo',
    nome: 'Fundação Iberê Camargo',
    local: 'Cristal • Porto Alegre',
    categoria: 'Museu e arte',
    imagem: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Exposições de arte em um edifício marcante junto ao Guaíba.',
  },
  {
    id: 'academia-ar-livre-marinha',
    nome: 'Treino ao ar livre no Marinha',
    local: 'Praia de Belas • Porto Alegre',
    categoria: 'Academia e bem-estar',
    imagem: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Uma opção para encaixar movimento e atividade física no passeio.',
  },
  {
    id: 'casa-de-cultura-mario-quintana',
    nome: 'Casa de Cultura Mario Quintana',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Cultura',
    imagem: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Exposições, cinema, teatro e espaços culturais para visitar.',
  },
  {
    id: 'jardim-botanico',
    nome: 'Jardim Botânico de Porto Alegre',
    local: 'Jardim Botânico • Porto Alegre',
    categoria: 'Natureza',
    imagem: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Um passeio entre jardins, trilhas e coleções de plantas.',
  },
  {
    id: 'teatro-sao-pedro',
    nome: 'Theatro São Pedro',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Teatro e cultura',
    imagem: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Um dos palcos tradicionais da cidade, com programação cultural.',
  },
  {
    id: 'usina-do-gasometro',
    nome: 'Usina do Gasômetro',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Cultura',
    imagem: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Espaço cultural e passeio à beira do Guaíba.',
  },
  {
    id: 'parque-marinha-do-brasil',
    nome: 'Parque Marinha do Brasil',
    local: 'Praia de Belas • Porto Alegre',
    categoria: 'Praça e parque',
    imagem: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Área verde ampla para caminhar, pedalar e aproveitar ao ar livre.',
  },
  {
    id: 'brique-da-redencao',
    nome: 'Brique da Redenção',
    local: 'Parque Farroupilha • Porto Alegre',
    categoria: 'Feira e cultura',
    imagem: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Feira de antiguidades, artesanato, arte e gastronomia.',
  },
  {
    id: 'restaurante-gambrinus',
    nome: 'Restaurante Gambrinus',
    local: 'Mercado Público • Porto Alegre',
    categoria: 'Restaurante',
    imagem: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Uma sugestão para fazer uma pausa e provar a culinária local.',
  },
  {
    id: 'museu-julio-de-castilhos',
    nome: 'Museu Júlio de Castilhos',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Museu',
    imagem: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Acervo histórico para conhecer um pouco mais do Rio Grande do Sul.',
  },
  {
    id: 'academia-ar-livre-redencao',
    nome: 'Treino ao ar livre na Redenção',
    local: 'Farroupilha • Porto Alegre',
    categoria: 'Academia e bem-estar',
    imagem: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Uma parada para se movimentar sem sair do passeio pelo parque.',
  },
  {
    id: 'centro-cultural-erico-verissimo',
    nome: 'Centro Cultural CEEE Erico Verissimo',
    local: 'Centro Histórico • Porto Alegre',
    categoria: 'Museu e arte',
    imagem: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
    descricao: 'Exposições e atividades culturais em um espaço histórico.',
  },
]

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
