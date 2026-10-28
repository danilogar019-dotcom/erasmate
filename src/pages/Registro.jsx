import { useState } from 'react';
import { Link } from 'react-router-dom';
import CampoTexto from '../components/CampoTexto';
import Aviso from '../components/Aviso';
import { patronEmail } from '../utils/validaciones';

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
  const [cuentaCreada, setCuentaCreada] = useState(false);

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      setCuentaCreada(true);
      setDatos(formularioVacio);
    }
  }

  const hayErrores = Object.keys(errores).length > 0;

  return (
    <main className="pagina-formulario">
      <h1>Crear cuenta</h1>

      {cuentaCreada && (
        <Aviso tipo="exito">
          Cuenta creada correctamente. Ya puedes <Link to="/login">iniciar sesión</Link>.
        </Aviso>
      )}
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
        <button type="submit" className="boton boton-primario">Crear cuenta</button>
        <p className="formulario__nota">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </form>
    </main>
  );
}

export default Registro;