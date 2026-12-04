import './BarraProgresso.css'

export default function BarraProgresso({ atual, total, rotulo = 'Progresso' }) {
  const porcentagem = total > 0 ? Math.min((atual / total) * 100, 100) : 0

  return (
    <div className="barra-progresso">
      <span className="barra-progresso__contador" aria-hidden="true">{atual}/{total}</span>
      <div
        className="barra-progresso__trilho"
        role="progressbar"
        aria-label={rotulo}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={atual}
        aria-valuetext={`Etapa ${atual} de ${total}`}
      >
        <span className="barra-progresso__preenchimento" style={{ width: `${porcentagem}%` }} />
      </div>
    </div>
  )
}
