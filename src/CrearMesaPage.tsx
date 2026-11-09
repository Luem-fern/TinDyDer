
import { supabase } from "./supabaseClient";
import FormularioMesa from "./FormularioMesa";
import { subirFotoMesa } from "./mesas/fotoMesa";
import type { DatosMesa } from "./tipos/DatosMesa";
import type { CrearMesaPageProps } from "./tipos/CrearMesaPageProps";
import {
  TABLA_MESAS,
  MENSAJE_FOTO_NO_SUBIDA,
  TEXTO_BOTON_CREAR_MESA,
} from "./constantes";

export default function CrearMesaPage({ idDm, alCrearMesa }: CrearMesaPageProps) {
  async function crearMesa(datos: DatosMesa, fotoElegida: File | null): Promise<string | null> {
    let urlFoto: string | null = null;

    if (fotoElegida !== null) {
      urlFoto = await subirFotoMesa(idDm, fotoElegida);
      if (urlFoto === null) return MENSAJE_FOTO_NO_SUBIDA;
    }

    const { error: errorInsert } = await supabase.from(TABLA_MESAS).insert({
      dm_id: idDm,
      tipo_juego: datos.tipoJuego,
      descripcion: datos.descripcion,
      max_jugadores: datos.cupoJugadores,
      lugar: datos.lugar,
      fecha_hora: new Date(datos.fechaHora).toISOString(),
      modalidad: datos.modalidad,
      foto_url: urlFoto,
    });

    if (errorInsert) return errorInsert.message;

    alCrearMesa();
    return null;
  }

  return (
    <section>
      <h2>Crear mesa</h2>
      <FormularioMesa textoBoton={TEXTO_BOTON_CREAR_MESA} alEnviar={crearMesa} />
    </section>
  );
}