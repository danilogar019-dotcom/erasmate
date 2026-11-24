import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import MenuSuperior from './components/MenuSuperior';
import AvisoConexion from './components/AvisoConexion';
import RutaProtegida from './components/RutaProtegida';

// Green Coding: cada página (menos Inicio) se descarga solo cuando se visita (code splitting)
const Lugares = lazy(() => import('./pages/Lugares'));
const Login = lazy(() => import('./pages/Login'));
const Registro = lazy(() => import('./pages/Registro'));
const Ayuda = lazy(() => import('./pages/Ayuda'));
const Perfil = lazy(() => import('./pages/Perfil'));
const NoEncontrada = lazy(() => import('./pages/NoEncontrada'));

function App() {
  return (
    <>
      <AvisoConexion />
      <MenuSuperior />
      <Suspense fallback={<main><p>Cargando...</p></main>}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/lugares" element={<Lugares />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/ayuda" element={<Ayuda />} />
          <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;