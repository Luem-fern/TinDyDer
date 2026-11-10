import { Link, useNavigate } from "react-router-dom";
import { FormularioMesa } from "../components/FormularioMesa";
import { RUTA_MESAS } from "../constants/reglas";
import { useSesion } from "../context/ProveedorSesion";
import { crearMesa } from "../services/mesaService";

export function CrearMesaPage() {
  const { usuario } = useSesion();
  const navegar = useNavigate();

  if (!usuario) return null;

  if (usuario.rol !== "DM") {
    return (
      <section className="pantalla">
        <p className="mensaje-error">Solo los DM pueden crear mesas.</p>
        <Link to={RUTA_MESAS}>Volver a las mesas</Link>
      </section>
    );
  }

  return (
    <section className="pantalla">
      <Link to={RUTA_MESAS} className="volver">
        ← Volver
      </Link>
      <h1 className="titulo-principal">Nueva mesa</h1>
      <FormularioMesa
        textoBoton="Publicar mesa"
        onGuardar={async (datosMesa) => {
          await crearMesa(datosMesa, usuario);
          navegar(RUTA_MESAS);
        }}
      />
    </section>
  );
}
