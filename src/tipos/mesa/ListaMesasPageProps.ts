import { Rol } from "../usuario/Rol";

export interface ListaMesasPageProps {
  idUsuario: string;
  rolUsuario: Rol;
  marcaRecarga: string;
  alAbrirChat: (idMesa: string) => void;
}