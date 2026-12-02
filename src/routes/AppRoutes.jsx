import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Catalogo from '../layouts/Catalogo.jsx'
import CriarRoteiro from '../layouts/CriarRoteiro.jsx'
import DetalhesDestino from '../layouts/DetalhesDestino.jsx'
import Inicio from '../layouts/Inicio.jsx'
import MinhasViagens from '../layouts/MinhasViagens.jsx'
import NotFound from '../layouts/NotFound.jsx'
import Perfil from '../layouts/Perfil.jsx'
import Roteiro from '../layouts/Roteiro.jsx'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/destinos/:destinoId" element={<DetalhesDestino />} />
        <Route path="/criar-roteiro" element={<CriarRoteiro />} />
        <Route path="/roteiro" element={<Roteiro />} />
        <Route path="/minhas-viagens" element={<MinhasViagens />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
