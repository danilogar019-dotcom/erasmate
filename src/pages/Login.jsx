import { useState } from 'react';
import { Link } from 'react-router-dom';
import CampoTexto from '../components/CampoTexto';
import Aviso from '../components/Aviso';
import { patronEmail } from '../utils/validaciones';

function validar(datos) {
  const errores = {};
  if (!datos.email.trim()) {
    errores.email = 'El email es obligatorio.';
  } else if (!patronEmail.test(datos.email)) {
    errores.email = 'Escribe un email válido, por ejemplo nombre@correo.com.';
  }
  if (!datos.contrasena) {
    errores.contrasena = 'La contraseña es obligatoria.';
  }
  return errores;
}

function Login() {
  const [datos, setDatos] = useState({ email: '', contrasena: '' });
  const [errores, setErrores] = useState({});
  const [sesionIniciada, setSesionIniciada] = useState(false);

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      localStorage.setItem('usuario', datos.email);
      setSesionIniciada(true);
    }
  }

  const hayErrores = Object.keys(errores).length > 0;

  return (
    <main className="pagina-formulario">
      <h1>Iniciar sesión</h1>

      {sesionIniciada && (
        <Aviso tipo="exito">
          Sesión iniciada correctamente. Ve a <Link to="/perfil">tu perfil</Link>.
        </Aviso>
      )}
      {hayErrores && (
        <Aviso tipo="error">Revisa los campos marcados en rojo.</Aviso>
      )}

      <form className="formulario" onSubmit={enviar} noValidate>
        <CampoTexto id="email" etiqueta="Email *" tipo="email" valor={datos.email}
          onChange={cambiarCampo} error={errores.email} autoComplete="email" />
        <CampoTexto id="contrasena" etiqueta="Contraseña *" tipo="password" valor={datos.contrasena}
          onChange={cambiarCampo} error={errores.contrasena} autoComplete="current-password" />

        <button type="submit" className="boton boton-primario">Iniciar sesión</button>
        <p className="formulario__nota">¿No tienes cuenta? <Link to="/registro">Crea una</Link></p>
      </form>
    </main>
  );
}

export default Login;