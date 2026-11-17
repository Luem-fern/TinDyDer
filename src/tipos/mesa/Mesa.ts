export interface Mesa {
  id: string;
  tipoJuego: string;
  maximoJugadores: number;
  lugar: string;
  fechaHora: string;
  esVirtual: boolean;
  descripcion: string;
  fotoUrl?: string;
  idDuenio: string;
  nombreDuenio: string;
}
