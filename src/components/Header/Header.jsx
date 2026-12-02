import Navegacao from '../Navegacao/Navegacao.jsx'
import './Header.css'

export default function Header() {
  return (
    <header className="header-site">
      <div className="header-site__conteudo">
        <a className="header-site__logo" href="/" aria-label="BAHgagem — início">
          BAHgagem
        </a>
        <Navegacao variant="desktop" />
      </div>
    </header>
  )
}
