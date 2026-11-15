
export interface PerfilUsuario {
  id: string;
  nombre: string;
  rol: "DM" | "Jugador";
  esAdmin: boolean;
}