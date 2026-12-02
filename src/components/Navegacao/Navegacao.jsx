import { NavLink, useLocation } from 'react-router-dom'
import { Earth, House, Luggage, Sparkles, UserRound } from 'lucide-react'
import './Navegacao.css'

const itens = [
  { label: 'Início', to: '/', Icone: House, end: true },
  { label: 'Explorar', to: '/catalogo', Icone: Earth },
  { label: 'Criar roteiro', to: '/criar-roteiro', Icone: Sparkles },
  { label: 'Minhas viagens', to: '/minhas-viagens', Icone: Luggage },
  { label: 'Perfil', to: '/perfil', Icone: UserRound, end: true },
]

export default function Navegacao({ variant = 'mobile' }) {
  const { pathname } = useLocation()

  return (
    <nav className={`navegacao navegacao--${variant}`} aria-label="Navegação principal">
      <ul className="navegacao__lista">
        {itens.map(({ label, to, Icone, end }) => (
          <li className="navegacao__item" key={to}>
            <NavLink
              className={({ isActive }) => {
                const rotaDeExploracao = to === '/catalogo' && pathname.startsWith('/destinos/')
                return `navegacao__link${isActive || rotaDeExploracao ? ' navegacao__link--ativo' : ''}`
              }}
              to={to}
              end={end}
            >
              {variant === 'mobile' && (
                <Icone className="navegacao__icone" aria-hidden="true" strokeWidth={2} />
              )}
              <span className="navegacao__rotulo">{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
