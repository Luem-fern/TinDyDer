
import { useState, ChangeEvent } from "react";
import Avatar from "./Avatar";
import { prepararAvatar } from "../utilidades/prepararAvatar";
import { subirArchivoAvatar, guardarAvatarUrl } from "../service/perfilService";
import { PropiedadesSelectorAvatar } from "../../tipos/PropiedadesSelectorAvatar";
import {
  TAMANIO_MAXIMO_AVATAR_BYTES,
  TIPOS_IMAGEN_PERMITIDOS,
} from "../../constants/avatar";

export default function SelectorAvatar({
  idUsuario,
  urlActual,
  nombre,
  onCambioAvatar,
}: PropiedadesSelectorAvatar) {
  const [subiendo, setSubiendo] = useState(false);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  async function manejarArchivoElegido(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!archivo) return;

    if (!TIPOS_IMAGEN_PERMITIDOS.includes(archivo.type)) {
      setMensajeError("Solo podés usar fotos en JPG, PNG o WebP.");
      return;
    }
    if (archivo.size > TAMANIO_MAXIMO_AVATAR_BYTES) {
      setMensajeError("La foto pesa más de 2 MB. Probá con una más chica.");
      return;
    }

    setSubiendo(true);
    setMensajeError(null);
    try {
      const imagenLista = await prepararAvatar(archivo);
      const urlNueva = await subirArchivoAvatar(idUsuario, imagenLista);
      await guardarAvatarUrl(idUsuario, urlNueva);
      onCambioAvatar(urlNueva);
    } catch (error) {
      setMensajeError((error as Error).message);
    } finally {
      setSubiendo(false);
    }
  }

  return (
    <div className="selector-avatar">
      <Avatar urlImagen={urlActual} nombre={nombre} />

      <label className="boton boton--secundario boton-cambiar-foto">
        {subiendo ? "Subiendo..." : "Cambiar foto"}
        <input
          type="file"
          accept={TIPOS_IMAGEN_PERMITIDOS.join(",")}
          onChange={manejarArchivoElegido}
          disabled={subiendo}
          hidden
        />
      </label>

      {mensajeError && (
        <p role="alert" className="mensaje-error">
          {mensajeError}
        </p>
      )}
    </div>
  );
}