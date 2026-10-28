import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Ayuda from './pages/Ayuda';
import NoEncontrada from './pages/NoEncontrada';
import BotonTema from './components/BotonTema';

function App() {
  return (
    <>
      <BotonTema />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/ayuda" element={<Ayuda />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;