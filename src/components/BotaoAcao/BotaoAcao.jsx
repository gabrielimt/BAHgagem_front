import './BotaoAcao.css'

export default function BotaoAcao({
  children,
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  variant = 'primario',
  ...props
}) {
  return (
    <button
      className={`botao-acao botao-acao--${variant}${className ? ` ${className}` : ''}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}
