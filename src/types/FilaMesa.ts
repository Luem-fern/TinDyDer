
export interface FilaMesa {
  id: string;
  dm_id: string;
  tipo_juego: string;
  max_jugadores: number;
  lugar: string;
  fecha_hora: string;
  modalidad: string;
  descripcion: string | null;
  foto_url: string | null;
}