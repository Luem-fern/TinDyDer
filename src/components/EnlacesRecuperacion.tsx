
import { Link } from "react-router-dom";

export function EnlacesRecuperacion() {
  return (
    <div className="recuperacion">
      <p>¿No recordás tus datos?</p>
      <div className="recuperacion__acciones">
        <Link to="/recuperar/contrasena" className="boton boton--secundario">
          Olvidé mi contraseña
        </Link>
        <Link to="/recuperar/id" className="boton boton--secundario">
          Olvidé mi ID
        </Link>
      </div>
    </div>
  );
}