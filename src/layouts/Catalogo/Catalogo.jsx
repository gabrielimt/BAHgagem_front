import CardDestino from '../../components/CardDestino/CardDestino.jsx'
import './Catalogo.css'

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
]

export default function Catalogo() {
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
          <div className="catalog-results-heading">
            <div>
              <p className="catalog-eyebrow">Inspire-se</p>
              <h2 id="catalog-results-title">Lugares para conhecer</h2>
            </div>
            <span className="catalog-count">{lugares.length} lugares</span>
          </div>

          <div className="catalog-grid">
            {lugares.map((lugar) => (
              <CardDestino key={lugar.id} destino={lugar} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}