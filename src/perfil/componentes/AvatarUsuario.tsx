
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { obtenerPerfil } from "../service/perfilService";

interface PropiedadesAvatarUsuario {
  idUsuario: string;
  nombre: string;
  tamanio?: number;
}

export default function AvatarUsuario({ idUsuario, nombre, tamanio }: PropiedadesAvatarUsuario) {
  const [urlAvatar, setUrlAvatar] = useState<string | null>(null);

  useEffect(() => {
    obtenerPerfil(idUsuario)
      .then((perfil) => setUrlAvatar(perfil.avatar_url))
      .catch(() => setUrlAvatar(null));
  }, [idUsuario]);

  return <Avatar urlImagen={urlAvatar} nombre={nombre} tamanio={tamanio} />;
}