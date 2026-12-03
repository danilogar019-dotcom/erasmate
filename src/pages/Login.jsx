import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CampoTexto from '../components/CampoTexto';
import Aviso from '../components/Aviso';
import { patronEmail } from '../utils/validaciones';
import { iniciarSesion } from '../services/api';
import { guardarSesion } from '../utils/sesion';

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
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Mensaje que llega desde otra página (registro correcto, ruta protegida...)
  const mensaje = location.state?.mensaje;
  const tipoMensaje = location.state?.tipo ?? 'exito';
  // Página a la que volver tras iniciar sesión (por defecto, el perfil)
  const destino = location.state?.desde ?? '/perfil';

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErrorServidor('');

    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      // El backend comprueba email y contraseña y devuelve { token, usuario }
      const respuesta = await iniciarSesion({
        email: datos.email.trim().toLowerCase(),
        password: datos.contrasena,
      });
      // Guardamos el usuario y su token JWT en sessionStorage y entramos a la zona logueada
      guardarSesion(respuesta.usuario, respuesta.token);
      navigate(destino, { replace: true });
    } catch (error) {
      // 401: datos incorrectos · sin conexión con el servidor
      setErrorServidor(error.message);
    } finally {
      setEnviando(false);
    }
  }

  const hayErrores = Object.keys(errores).length > 0;

  return (
    <main className="pagina-formulario">
      <h1>Iniciar sesión</h1>

      {mensaje && !errorServidor && <Aviso tipo={tipoMensaje}>{mensaje}</Aviso>}
      {errorServidor && <Aviso tipo="error">{errorServidor}</Aviso>}
      {hayErrores && (
        <Aviso tipo="error">Revisa los campos marcados en rojo.</Aviso>
      )}

      <form className="formulario" onSubmit={enviar} noValidate>
        <CampoTexto id="email" etiqueta="Email *" tipo="email" valor={datos.email}
          onChange={cambiarCampo} error={errores.email} autoComplete="email" />
        <CampoTexto id="contrasena" etiqueta="Contraseña *" tipo="password" valor={datos.contrasena}
          onChange={cambiarCampo} error={errores.contrasena} autoComplete="current-password" />

        <button type="submit" className="boton boton-primario" disabled={enviando} aria-busy={enviando}>
          {enviando ? 'Iniciando sesión…' : 'Iniciar sesión'}
        </button>
        <p className="formulario__nota">¿No tienes cuenta? <Link to="/registro">Crea una</Link></p>
      </form>
    </main>
  );
}

export default Login;