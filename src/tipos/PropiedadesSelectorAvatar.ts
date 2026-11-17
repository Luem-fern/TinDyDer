
export interface PropiedadesSelectorAvatar {
  idUsuario: string;
  urlActual: string | null;
  nombre: string;
  onCambioAvatar: (urlNueva: string) => void;
}