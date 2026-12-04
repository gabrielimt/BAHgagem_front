import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, X } from 'lucide-react'
import BarraProgresso from '../../components/BarraProgresso/BarraProgresso.jsx'
import BotaoAcao from '../../components/BotaoAcao/BotaoAcao.jsx'
import CampoTexto from '../../components/CampoTexto/CampoTexto.jsx'
import OpcaoSelecao from '../../components/OpcaoSelecao/OpcaoSelecao.jsx'
import { lugares } from '../../data/lugares.js'
import './CriarRoteiro.css'

const OPCOES = {
  inicio: [
    { value: 'tenhoIdeias', title: 'Tenho alguns lugares em mente', description: 'Conte o que não pode faltar. A gente organiza o restante do roteiro.' },
    { value: 'queroSugestoes', title: 'Quero descobrir novas opções', description: 'Conte seus interesses e vamos pensar no roteiro juntos.' },
  ],
  duracao: Array.from({ length: 7 }, (_, indice) => {
    const dias = indice + 1
    return { value: `${dias} ${dias === 1 ? 'dia' : 'dias'}`, title: `${dias} ${dias === 1 ? 'dia' : 'dias'}` }
  }),
  interesses: [
    { value: 'Cultura', title: 'Cultura', icon: '🎭' },
    { value: 'Gastronomia', title: 'Gastronomia', icon: '🍲' },
    { value: 'Natureza', title: 'Natureza', icon: '🌿' },
    { value: 'Geek e anime', title: 'Geek e anime', icon: '🎮' },
    { value: 'Compras', title: 'Compras', icon: '🛍️' },
    { value: 'História', title: 'História', icon: '🏛️' },
  ],
  ritmo: [
    { value: 'intenso', title: 'Quero aproveitar bastante', description: 'Mais paradas e dias bem preenchidos.' },
    { value: 'tranquilo', title: 'Prefiro ir com calma', description: 'Mais tempo livre entre os passeios.' },
  ],
  rotina: [
    { value: 'manter', title: 'Quero manter minha rotina', description: 'Por exemplo: academia ou outro hábito.' },
    { value: 'passeios', title: 'Quero focar nos passeios', description: 'Deixe os hábitos do dia a dia para depois.' },
  ],
  transporte: [
    { value: 'A pé', title: 'A pé', icon: '🚶' },
    { value: 'Transporte público', title: 'Transporte público', icon: '🚌' },
    { value: 'Carro ou aplicativo', title: 'Carro ou aplicativo', icon: '🚗' },
    { value: 'Um pouco de cada', title: 'Um pouco de cada', icon: '🧭' },
  ],
  orcamento: [
    { value: 'Econômico', title: 'Econômico', description: 'Priorize opções gratuitas e acessíveis.' },
    { value: 'Moderado', title: 'Moderado', description: 'Misture opções acessíveis e experiências especiais.' },
    { value: 'Flexível', title: 'Flexível', description: 'Escolha o que combinar melhor com o passeio.' },
  ],
}

const ETAPA_CONSENTIMENTO = {
  key: 'consentimento', title: 'Vamos personalizar sua viagem?',
  description: 'Usaremos suas preferências para sugerir lugares e organizar seu roteiro em Porto Alegre.', type: 'consent',
}
const ETAPA_INICIO = {
  key: 'inicio', title: 'Você já tem algo que quer incluir?',
  description: 'Pode ser um lugar específico ou um tipo de experiência. Você não precisa ter o roteiro pronto.',
  type: 'single', options: OPCOES.inicio,
}
const ETAPA_DURACAO = {
  key: 'duracao', title: 'Quanto tempo você vai ficar?',
  description: 'A duração ajuda a equilibrar passeios e rotina.', type: 'single', options: OPCOES.duracao,
}
const ETAPA_ITENS_INDISPENSAVEIS = {
  key: 'itensIndispensaveis', title: 'O que não pode faltar na viagem?',
  description: 'Escolha atrações do catálogo ou adicione um lugar ou experiência personalizado.',
  type: 'multiple',
  options: lugares.map(({ id, nome, categoria, local }) => ({
    value: id,
    title: nome,
    description: `${categoria} · ${local}`,
  })),
}
const ETAPA_INTERESSES = {
  key: 'interesses', title: 'O que você gosta de fazer?',
  description: 'Escolha todos os temas que gostaria de encontrar no roteiro.',
  type: 'multiple', options: OPCOES.interesses,
}
const ETAPA_RITMO = {
  key: 'ritmo', title: 'Qual ritmo combina com você?',
  description: 'A gente ajusta a quantidade de paradas ao seu jeito de viajar.', type: 'single', options: OPCOES.ritmo,
}
const ETAPA_ROTINA = {
  key: 'rotina', title: 'Quer manter sua rotina na viagem?',
  description: 'Em estadias mais longas, podemos encaixar seus hábitos perto dos passeios.', type: 'single', options: OPCOES.rotina,
}
const ETAPA_TRANSPORTE = {
  key: 'transporte', title: 'Como você pretende se deslocar?',
  description: 'Vamos considerar isso ao organizar os lugares por proximidade.', type: 'single', options: OPCOES.transporte,
}
const ETAPA_ORCAMENTO = {
  key: 'orcamento', title: 'Qual faixa de orçamento prefere?',
  description: 'Isso ajuda a escolher experiências que cabem nos seus planos.', type: 'single', options: OPCOES.orcamento,
}
const ETAPA_REVISAO = {
  key: 'revisao', title: 'Tudo certo com suas escolhas?',
  description: 'Revise suas preferências antes de montar o roteiro.', type: 'review',
}

const ETAPAS_COM_ITENS_INDISPENSAVEIS = [
  ETAPA_CONSENTIMENTO, ETAPA_INICIO, ETAPA_DURACAO, ETAPA_ITENS_INDISPENSAVEIS,
  ETAPA_INTERESSES, ETAPA_RITMO, ETAPA_ROTINA, ETAPA_TRANSPORTE, ETAPA_ORCAMENTO, ETAPA_REVISAO,
]

const ETAPAS_COM_SUGESTOES = [
  ETAPA_CONSENTIMENTO, ETAPA_INICIO, ETAPA_DURACAO, ETAPA_INTERESSES,
  ETAPA_RITMO, ETAPA_ROTINA, ETAPA_TRANSPORTE, ETAPA_ORCAMENTO, ETAPA_REVISAO,
]

function formatarResposta(chave, respostas) {
  if (chave === 'interesses') return respostas.interesses?.join(', ')
  if (chave === 'rotina') return respostas.rotina === 'manter' ? respostas.habito || 'Manter minha rotina' : 'Focar nos passeios'
  return respostas[chave]
}

export default function CriarRoteiro() {
  const navigate = useNavigate()
  const [respostas, setRespostas] = useState({})
  const [indiceEtapa, setIndiceEtapa] = useState(0)
  const [buscaAtracao, setBuscaAtracao] = useState('')
  const [atracaoPersonalizada, setAtracaoPersonalizada] = useState('')
  const etapas = useMemo(
    () => (respostas.inicio === 'tenhoIdeias'
      ? ETAPAS_COM_ITENS_INDISPENSAVEIS
      : ETAPAS_COM_SUGESTOES),
    [respostas.inicio],
  )
  const etapa = etapas[Math.min(indiceEtapa, etapas.length - 1)]
  const valor = respostas[etapa.key]
  const ultimaEtapa = indiceEtapa === etapas.length - 1

  function atualizarResposta(chave, novoValor) {
    setRespostas((atual) => ({ ...atual, [chave]: novoValor }))
  }

  function voltar() {
    if (indiceEtapa === 0) {
      navigate('/')
      return
    }
    setIndiceEtapa((atual) => atual - 1)
  }

  function continuar() {
    if (ultimaEtapa) {
      navigate('/roteiro', { state: { preferencias: respostas } })
      return
    }
    setIndiceEtapa((atual) => atual + 1)
  }

  function alternarOpcaoMultipla(chave, opcao) {
    const selecionadas = respostas[chave] || []
    atualizarResposta(
      chave,
      selecionadas.includes(opcao)
        ? selecionadas.filter((item) => item !== opcao)
        : [...selecionadas, opcao],
    )
  }

  function adicionarAtracaoPersonalizada() {
    const nome = atracaoPersonalizada.trim()
    if (!nome) return

    const valorPersonalizado = `personalizado:${nome}`
    const jaAdicionada = (respostas.itensIndispensaveis || []).some(
      (item) => item.toLocaleLowerCase('pt-BR') === valorPersonalizado.toLocaleLowerCase('pt-BR'),
    )
    if (!jaAdicionada) alternarOpcaoMultipla('itensIndispensaveis', valorPersonalizado)
    setAtracaoPersonalizada('')
  }

  function removerAtracaoPersonalizada(valorPersonalizado) {
    atualizarResposta(
      'itensIndispensaveis',
      (respostas.itensIndispensaveis || []).filter((item) => item !== valorPersonalizado),
    )
  }

  function podeContinuar() {
    if (etapa.key === 'consentimento') return Boolean(respostas.consentimento)
    if (etapa.key === 'interesses') return Boolean(respostas.interesses?.length)
    if (etapa.key === 'itensIndispensaveis') return Boolean(respostas.itensIndispensaveis?.length)
    if (etapa.key === 'revisao') return true
    return Boolean(valor)
  }

  const nomesIndispensaveis = (respostas.itensIndispensaveis || [])
    .map((id) => id.startsWith('personalizado:')
      ? id.slice('personalizado:'.length)
      : lugares.find((lugar) => lugar.id === id)?.nome)
    .filter(Boolean)
  const atracoesPersonalizadasSelecionadas = (respostas.itensIndispensaveis || [])
    .filter((item) => item.startsWith('personalizado:'))
    .map((item) => ({ valor: item, nome: item.slice('personalizado:'.length) }))
  const opcoesVisiveis = etapa.key === 'itensIndispensaveis' && buscaAtracao.trim()
    ? etapa.options.filter((opcao) => `${opcao.title} ${opcao.description}`.toLocaleLowerCase('pt-BR').includes(buscaAtracao.trim().toLocaleLowerCase('pt-BR')))
    : etapa.options

  const resumo = [
    ['Duração', respostas.duracao],
    ['Atrações que não podem faltar', nomesIndispensaveis.join(', ')],
    ['Interesses', respostas.interesses?.join(', ')],
    ['Ritmo', respostas.ritmo === 'intenso' ? 'Aproveitar bastante' : 'Ir com calma'],
    ['Rotina', formatarResposta('rotina', respostas)],
    ['Deslocamento', respostas.transporte],
    ['Orçamento', respostas.orcamento],
  ]

  return (
    <main className="criar-roteiro" aria-label="Criar roteiro de viagem">
      <div className="criar-roteiro__painel">
        <header className="criar-roteiro__topo">
          <BarraProgresso
            atual={indiceEtapa + 1}
            total={etapas.length}
            rotulo="Progresso da criação do roteiro"
          />
          <button
            aria-label="Fechar criação do roteiro"
            className="criar-roteiro__fechar"
            onClick={() => navigate('/')}
            type="button"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <section className="criar-roteiro__conteudo" aria-live="polite">
          <div className="criar-roteiro__cabecalho-etapa">
            <p className="criar-roteiro__sobretitulo">Vamos planejar sua viagem</p>
            <h1>{etapa.title}</h1>
            <p className="criar-roteiro__descricao">{etapa.description}</p>
          </div>

          {etapa.type === 'consent' && (
            <label className="criar-roteiro__consentimento">
              <input
                checked={Boolean(respostas.consentimento)}
                onChange={(evento) => atualizarResposta('consentimento', evento.target.checked)}
                type="checkbox"
              />
              <span>Concordo com o uso das minhas preferências para personalizar este roteiro.</span>
            </label>
          )}

          {etapa.key === 'itensIndispensaveis' && (
            <>
              <div className="criar-roteiro__personalizado">
                <div className="criar-roteiro__personalizado-cabecalho">
                  <strong>Personalizado</strong>
                  <p>Adicione um lugar ou uma experiência que não aparece no catálogo.</p>
                </div>
                <div className="criar-roteiro__personalizado-controles">
                  <CampoTexto
                    id="atracao-personalizada"
                    label="O que você quer incluir?"
                    placeholder="Digite o nome de um lugar ou experiência"
                    value={atracaoPersonalizada}
                    onChange={(evento) => setAtracaoPersonalizada(evento.target.value)}
                    tipo="text"
                  />
                  <BotaoAcao
                    className="criar-roteiro__adicionar-personalizado"
                    disabled={!atracaoPersonalizada.trim()}
                    onClick={adicionarAtracaoPersonalizada}
                    variant="secundario"
                  >
                    Adicionar
                  </BotaoAcao>
                </div>
                {atracoesPersonalizadasSelecionadas.length > 0 && (
                  <ul className="criar-roteiro__personalizados-selecionados" aria-label="Atrações personalizadas adicionadas">
                    {atracoesPersonalizadasSelecionadas.map(({ valor, nome }) => (
                      <li key={valor}>
                        <span>{nome}</span>
                        <button
                          aria-label={`Remover ${nome}`}
                          onClick={() => removerAtracaoPersonalizada(valor)}
                          type="button"
                        >
                          <X aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="criar-roteiro__busca-atracao">
                <CampoTexto
                  id="buscar-atracao"
                  label="Ou escolha uma atração do catálogo"
                  placeholder="Ex.: parque, museu, gastronomia"
                  value={buscaAtracao}
                  onChange={(evento) => setBuscaAtracao(evento.target.value)}
                  tipo="search"
                />
              </div>
            </>
          )}

          {(etapa.type === 'single' || etapa.type === 'multiple') && (
            <div className={`criar-roteiro__opcoes${etapa.key === 'interesses' ? ' criar-roteiro__opcoes--grade' : ''}${etapa.key === 'itensIndispensaveis' ? ' criar-roteiro__opcoes--atracoes' : ''}`}>
              {opcoesVisiveis.length > 0 ? opcoesVisiveis.map((opcao) => (
                <OpcaoSelecao
                  key={opcao.value}
                  selecionada={etapa.type === 'multiple'
                    ? (respostas[etapa.key] || []).includes(opcao.value)
                    : valor === opcao.value}
                  multipla={etapa.type === 'multiple'}
                  icone={opcao.icon}
                  descricao={opcao.description}
                  onClick={() => etapa.type === 'multiple'
                    ? alternarOpcaoMultipla(etapa.key, opcao.value)
                    : atualizarResposta(etapa.key, opcao.value)}
                >
                  {opcao.title}
                </OpcaoSelecao>
              )) : (
                <p className="criar-roteiro__sem-atracoes">Nenhuma atração encontrada. Tente outro termo.</p>
              )}
            </div>
          )}

          {etapa.key === 'rotina' && valor === 'manter' && (
            <div className="criar-roteiro__campo-adicional">
              <CampoTexto
                id="habito"
                label="Qual hábito você quer manter?"
                placeholder="Ex.: academia pela manhã"
                value={respostas.habito || ''}
                onChange={(evento) => atualizarResposta('habito', evento.target.value)}
                tipo="text"
              />
            </div>
          )}

          {etapa.type === 'review' && (
            <div className="criar-roteiro__resumo">
              {resumo.filter(([, item]) => item).map(([rotulo, item]) => (
                <p key={rotulo}><strong>{rotulo}</strong><span>{item}</span></p>
              ))}
            </div>
          )}
        </section>

        <footer className="criar-roteiro__acoes">
          <div className="criar-roteiro__acoes-conteudo">
            {indiceEtapa > 0 && (
              <BotaoAcao onClick={voltar} variant="secundario" aria-label="Voltar para a etapa anterior">
                <ArrowLeft aria-hidden="true" />
                Voltar
              </BotaoAcao>
            )}
            <BotaoAcao
              className="criar-roteiro__continuar"
              onClick={continuar}
              disabled={!podeContinuar()}
              variant="primario"
            >
              {ultimaEtapa ? 'Gerar meu roteiro' : 'Continuar'}
            </BotaoAcao>
          </div>
        </footer>
      </div>
    </main>
  )
}
