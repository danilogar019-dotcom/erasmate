import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Lugares from './pages/Lugares';
import DetalleLugar from './pages/DetalleLugar';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Ayuda from './pages/Ayuda';
import Perfil from './pages/Perfil';
import NoEncontrada from './pages/NoEncontrada';
import MenuSuperior from './components/MenuSuperior';
import AvisoConexion from './components/AvisoConexion';
import ControlSesion from './components/ControlSesion';
import AplicarPreferencias from './components/AplicarPreferencias';
import AyudaF1 from './components/AyudaF1';
import RutaProtegida from './components/RutaProtegida';

function App() {
  return (
    <>
      <AvisoConexion />
      <ControlSesion />
      <AplicarPreferencias />
      <AyudaF1 />
      <MenuSuperior />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/lugares" element={<Lugares />} />
        <Route path="/lugares/:id" element={<DetalleLugar />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/ayuda" element={<Ayuda />} />
        <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;