
import { PropiedadesAvatar } from "../../tipos/PropiedadesAvatar";
import { TAMANIO_AVATAR_DEFECTO } from "../../constants/avatar";

export default function Avatar({
  urlImagen,
  nombre,
  tamanio = TAMANIO_AVATAR_DEFECTO,
  marcoClase = "",
}: PropiedadesAvatar) {
  const inicial = nombre.trim().charAt(0).toUpperCase();

  return (
    <div
      className={`avatar-contenedor ${marcoClase}`}
      style={{ width: tamanio, height: tamanio }}
    >
      {urlImagen ? (
        <img src={urlImagen} alt={`Foto de ${nombre}`} className="avatar-imagen" />
      ) : (
        <span className="avatar-inicial" aria-label={`Avatar de ${nombre}`}>
          {inicial}
        </span>
      )}
    </div>
  );
}