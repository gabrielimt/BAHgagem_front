import { useParams } from 'react-router-dom'

export default function DetalhesDestino() {
  const { destinoId } = useParams()
  return <main><h1>Detalhes do destino</h1><p>Destino: {destinoId}</p></main>
}
