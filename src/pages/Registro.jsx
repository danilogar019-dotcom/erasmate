import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CampoTexto from '../components/CampoTexto';
import Aviso from '../components/Aviso';
import { patronEmail } from '../utils/validaciones';
import { registrarUsuario } from '../services/api';

const formularioVacio = { nombre: '', email: '', contrasena: '', repetir: '' };

function validar(datos) {
  const errores = {};
  if (!datos.nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.';
  }
  if (!datos.email.trim()) {
    errores.email = 'El email es obligatorio.';
  } else if (!patronEmail.test(datos.email)) {
    errores.email = 'Escribe un email válido, por ejemplo nombre@correo.com.';
  }
  if (datos.contrasena.length < 8) {
    errores.contrasena = 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (datos.repetir !== datos.contrasena) {
    errores.repetir = 'Las contraseñas no coinciden.';
  }
  return errores;
}

function Registro() {
  const [datos, setDatos] = useState(formularioVacio);
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErrorServidor('');

    // 1. Validación en el navegador: si hay errores, no se envía la petición
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    // 2. Petición al backend: guarda el usuario en la tabla "usuario"
    setEnviando(true);
    try {
      await registrarUsuario({
        nombre: datos.nombre.trim(),
        email: datos.email.trim().toLowerCase(),
        password: datos.contrasena,
      });
      // 3. Registro correcto: salto al login con un mensaje de éxito
      navigate('/login', {
        state: { mensaje: 'Cuenta creada correctamente. Ya puedes iniciar sesión.' },
      });
    } catch (error) {
      // Email ya registrado (409), sin conexión con el servidor, etc.
      setErrorServidor(error.message);
    } finally {
      setEnviando(false);
    }
  }

  const hayErrores = Object.keys(errores).length > 0;

  return (
    <main className="pagina-formulario">
      <h1>Crear cuenta</h1>

      {errorServidor && <Aviso tipo="error">{errorServidor}</Aviso>}
      {hayErrores && (
        <Aviso tipo="error">Revisa los campos marcados en rojo.</Aviso>
      )}

      <form className="formulario" onSubmit={enviar} noValidate>
        <CampoTexto id="nombre" etiqueta="Nombre *" valor={datos.nombre}
          onChange={cambiarCampo} error={errores.nombre} autoComplete="name" />
        <CampoTexto id="email" etiqueta="Email *" tipo="email" valor={datos.email}
          onChange={cambiarCampo} error={errores.email} autoComplete="email"
          ayuda="Ejemplo: nombre@correo.com" />
        <CampoTexto id="contrasena" etiqueta="Contraseña *" tipo="password" valor={datos.contrasena}
          onChange={cambiarCampo} error={errores.contrasena} autoComplete="new-password"
          ayuda="Mínimo 8 caracteres." />
        <CampoTexto id="repetir" etiqueta="Repite la contraseña *" tipo="password" valor={datos.repetir}
          onChange={cambiarCampo} error={errores.repetir} autoComplete="new-password" />

        <p className="formulario__nota">Los campos con * son obligatorios.</p>
        <button type="submit" className="boton boton-primario" disabled={enviando} aria-busy={enviando}>
          {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
        <p className="formulario__nota">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </form>
    </main>
  );
}

export default Registro;