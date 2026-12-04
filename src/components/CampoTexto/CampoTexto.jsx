import './CampoTexto.css'

export default function CampoTexto({
  ajuda,
  id,
  label,
  multiline = false,
  onChange,
  placeholder,
  tipo = 'text',
  value,
}) {
  const Campo = multiline ? 'textarea' : 'input'

  return (
    <div className="campo-texto">
      <label className="campo-texto__rotulo" htmlFor={id}>{label}</label>
      {ajuda && <p className="campo-texto__ajuda" id={`${id}-ajuda`}>{ajuda}</p>}
      <Campo
        aria-describedby={ajuda ? `${id}-ajuda` : undefined}
        className="campo-texto__controle"
        id={id}
        onChange={onChange}
        placeholder={placeholder}
        rows={multiline ? 6 : undefined}
        type={multiline ? undefined : tipo}
        value={value}
      />
    </div>
  )
}
