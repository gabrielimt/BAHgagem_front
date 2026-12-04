import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Clock3, MapPin, Sparkles } from 'lucide-react'
import BotaoAcao from '../../components/BotaoAcao/BotaoAcao.jsx'
import { lugares } from '../../data/lugares.js'
import './Roteiro.css'

const ROTEIRO_DEMONSTRACAO = [
  {
    dia: 'Dia 1',
    tema: 'Centro e cultura',
    paradas: [
      { turno: 'Manhã', lugar: 'Mercado Público de Porto Alegre', categoria: 'Gastronomia e cultura' },
      { turno: 'Tarde', lugar: 'Casa de Cultura Mario Quintana', categoria: 'Cultura' },
      { turno: 'Fim de tarde', lugar: 'Orla do Guaíba', categoria: 'Passeio ao ar livre' },
    ],
  },
  {
    dia: 'Dia 2',
    tema: 'Parques e cidade',
    paradas: [
      { turno: 'Manhã', lugar: 'Parque Farroupilha', categoria: 'Natureza e lazer' },
      { turno: 'Almoço', lugar: 'Experiência gastronômica local', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Museu de Arte do Rio Grande do Sul', categoria: 'Cultura' },
    ],
  },
  {
    dia: 'Dia 3',
    tema: 'Bairros e sabores',
    paradas: [
      { turno: 'Manhã', lugar: 'Brique da Redenção', categoria: 'Feira e cultura' },
      { turno: 'Almoço', lugar: 'Culinária regional', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Parque Moinhos de Vento', categoria: 'Natureza e lazer' },
    ],
  },
  {
    dia: 'Dia 4',
    tema: 'Arte e arquitetura',
    paradas: [
      { turno: 'Manhã', lugar: 'Fundação Iberê', categoria: 'Arte' },
      { turno: 'Almoço', lugar: 'Experiência gastronômica local', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Centro histórico', categoria: 'Arquitetura e cultura' },
    ],
  },
  {
    dia: 'Dia 5',
    tema: 'Mais natureza',
    paradas: [
      { turno: 'Manhã', lugar: 'Jardim Botânico', categoria: 'Natureza' },
      { turno: 'Almoço', lugar: 'Café ou restaurante local', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Parque urbano', categoria: 'Lazer ao ar livre' },
    ],
  },
  {
    dia: 'Dia 6',
    tema: 'Cultura local',
    paradas: [
      { turno: 'Manhã', lugar: 'Espaço cultural', categoria: 'Cultura' },
      { turno: 'Almoço', lugar: 'Mercado ou feira local', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Passeio por um bairro de Porto Alegre', categoria: 'Experiência local' },
    ],
  },
  {
    dia: 'Dia 7',
    tema: 'Um dia flexível',
    paradas: [
      { turno: 'Manhã', lugar: 'Lugar escolhido por você', categoria: 'Sua preferência' },
      { turno: 'Almoço', lugar: 'Experiência gastronômica local', categoria: 'Gastronomia' },
      { turno: 'Tarde', lugar: 'Passeio livre pela cidade', categoria: 'Tempo flexível' },
    ],
  },
]

function ListaDeItens({ itens, detalhe }) {
  return (
    <ol className="roteiro__lista-importada">
      {itens.map((lugar, indice) => (
        <li className="roteiro__lugar-importado" key={lugar.id}>
          <span className="roteiro__numero">{indice + 1}</span>
          <span className="roteiro__lugar-texto">
            <strong>{lugar.nome}</strong>
            <small>{lugar.categoria} · {lugar.local}</small>
            <small>{detalhe}</small>
          </span>
        </li>
      ))}
    </ol>
  )
}

function CartaoDia({ dia }) {
  return (
    <article className="roteiro__dia">
      <header className="roteiro__dia-cabecalho">
        <div>
          <p>{dia.dia}</p>
          <h2>{dia.tema}</h2>
        </div>
        <span className="roteiro__dia-contagem">{dia.paradas.length} paradas</span>
      </header>
      <ol className="roteiro__paradas">
        {dia.paradas.map((parada) => (
          <li className="roteiro__parada" key={`${parada.turno}-${parada.lugar}`}>
            <span className="roteiro__linha" aria-hidden="true" />
            <div className="roteiro__parada-horario"><Clock3 aria-hidden="true" />{parada.turno}</div>
            <div className="roteiro__parada-cartao">
              <span className="roteiro__categoria">{parada.categoria}</span>
              <h3>{parada.lugar}</h3>
              <p><MapPin aria-hidden="true" /> Porto Alegre, RS</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

function Preferencias({ dados }) {
  const interesses = dados.interesses?.join(', ')
  const ritmo = dados.ritmo === 'intenso' ? 'Mais passeios' : dados.ritmo === 'tranquilo' ? 'Mais tranquilo' : null
  const rotina = dados.rotina === 'manter' ? (dados.habito || 'Manter rotina') : dados.rotina === 'passeios' ? 'Focar nos passeios' : null
  const etiquetas = [dados.duracao, interesses, ritmo, rotina, dados.transporte, dados.orcamento].filter(Boolean)

  return (
    <section className="roteiro__preferencias" aria-label="Preferências selecionadas">
      <h2>Suas preferências</h2>
      <ul>{etiquetas.map((etiqueta) => <li key={etiqueta}>{etiqueta}</li>)}</ul>
    </section>
  )
}

export default function Roteiro() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const preferencias = state?.preferencias
  const temItensIndispensaveis = preferencias?.inicio === 'tenhoIdeias'
  const atracoesIndispensaveis = (preferencias?.itensIndispensaveis || [])
    .map((id) => id.startsWith('personalizado:')
      ? {
          id,
          nome: id.slice('personalizado:'.length),
          categoria: 'Personalizado',
          local: 'Adicionado por você',
          personalizado: true,
        }
      : lugares.find((lugar) => lugar.id === id))
    .filter(Boolean)
  const quantidadeDias = Math.min(Math.max(Number.parseInt(preferencias?.duracao, 10) || 1, 1), ROTEIRO_DEMONSTRACAO.length)
  const diasDemonstracao = ROTEIRO_DEMONSTRACAO.slice(0, quantidadeDias)

  return (
    <main className="roteiro container">
      {preferencias ? (
        <>
          <div className="roteiro__topo">
            <span className="roteiro__selo"><Sparkles aria-hidden="true" /> Prévia demonstrativa</span>
            <BotaoAcao onClick={() => navigate('/criar-roteiro')} variant="secundario">
              Criar outro roteiro
            </BotaoAcao>
          </div>

          <header className="roteiro__cabecalho">
            <p className="roteiro__sobretitulo">Porto Alegre, RS</p>
            <h1>{temItensIndispensaveis ? 'Seu roteiro começa com essas ideias' : 'Uma ideia para sua viagem'}</h1>
            <p>
              {temItensIndispensaveis
                ? `Anotamos o que você quer incluir. A lista ainda não foi organizada no trajeto. A prévia respeita a duração escolhida: ${preferencias.duracao}.`
                : `A prévia respeita a duração escolhida: ${preferencias.duracao}. Os locais e a sequência são ilustrativos, não foram gerados com dados reais.`}
            </p>
          </header>

          <div className="roteiro__aviso" role="note">
            <strong>Exemplo visual:</strong> locais, sequência e turnos são ilustrativos. Horários de funcionamento,
            distâncias e disponibilidade ainda não foram consultados.
          </div>

          {temItensIndispensaveis && (
            <section className="roteiro__secao" aria-labelledby="roteiro-lugares-titulo">
              <div className="roteiro__secao-cabecalho">
                <div>
                  <p className="roteiro__sobretitulo">Sua lista de ideias</p>
                  <h2 id="roteiro-lugares-titulo">O que não pode faltar</h2>
                </div>
                <span className="roteiro__status">Ainda não organizado</span>
              </div>
              <ListaDeItens
                itens={atracoesIndispensaveis}
                detalhe="Será considerado ao montar o roteiro final"
              />
            </section>
          )}

          <section className="roteiro__secao" aria-labelledby="roteiro-amostra-titulo">
            <div className="roteiro__secao-cabecalho">
              <div>
                <p className="roteiro__sobretitulo">Formato do resultado</p>
                <h2 id="roteiro-amostra-titulo">Exemplo visual de {quantidadeDias} {quantidadeDias === 1 ? 'dia' : 'dias'}</h2>
              </div>
            </div>
            <div className="roteiro__dias">
              {diasDemonstracao.map((dia) => <CartaoDia dia={dia} key={dia.dia} />)}
            </div>
          </section>

          <Preferencias dados={preferencias} />

          <div className="roteiro__rodape">
            <p>Quando a geração estiver conectada, esta prévia será substituída por um roteiro baseado nas suas escolhas e nos dados disponíveis.</p>
            <BotaoAcao onClick={() => navigate('/')} variant="primario">
              Voltar ao início <ArrowRight aria-hidden="true" />
            </BotaoAcao>
          </div>
        </>
      ) : (
        <section className="roteiro__vazio">
          <span className="roteiro__selo"><Sparkles aria-hidden="true" /> Roteiros</span>
          <h1>Seu próximo roteiro começa aqui.</h1>
          <p>Responda algumas perguntas para ver uma prévia do resultado e reunir suas preferências de viagem.</p>
          <BotaoAcao onClick={() => navigate('/criar-roteiro')} variant="primario">
            Criar roteiro <ArrowRight aria-hidden="true" />
          </BotaoAcao>
        </section>
      )}
    </main>
  )
}
