
export interface Aviso {
  id: string;
  usuario_id: string;
  tipo: "mensaje_mesa" | "mesa_nueva";
  mesa_id: string;
  tipo_juego: string | null;
  fecha_hora: string | null;
  leido: boolean;
  created_at: string;
}