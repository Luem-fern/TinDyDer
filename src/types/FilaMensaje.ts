
// Forma en que la tabla mensajes_mesa guarda cada mensaje.
export interface FilaMensaje {
  id: string;
  autor_id: string;
  autor_nombre: string;
  contenido: string;
  created_at: string;
}