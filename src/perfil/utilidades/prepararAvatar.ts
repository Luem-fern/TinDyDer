
import { LADO_AVATAR_PIXELES, CALIDAD_JPEG_AVATAR } from "../../constants/avatar";

export function prepararAvatar(archivoOriginal: File): Promise<Blob> {
  return new Promise((resolver, rechazar) => {
    const imagen = new Image();
    const urlTemporal = URL.createObjectURL(archivoOriginal);

    imagen.onload = () => {
      const ladoRecorte = Math.min(imagen.width, imagen.height);
      const posicionX = (imagen.width - ladoRecorte) / 2;
      const posicionY = (imagen.height - ladoRecorte) / 2;

      const lienzo = document.createElement("canvas");
      lienzo.width = LADO_AVATAR_PIXELES;
      lienzo.height = LADO_AVATAR_PIXELES;

      const contexto = lienzo.getContext("2d");
      if (!contexto) {
        URL.revokeObjectURL(urlTemporal);
        rechazar(new Error("Canvas no disponible"));
        return;
      }

      contexto.drawImage(
        imagen,
        posicionX,
        posicionY,
        ladoRecorte,
        ladoRecorte,
        0,
        0,
        LADO_AVATAR_PIXELES,
        LADO_AVATAR_PIXELES
      );

      lienzo.toBlob(
        (blob) => {
          URL.revokeObjectURL(urlTemporal);
          if (blob) {
            resolver(blob);
          } else {
            rechazar(new Error("No se pudo procesar la imagen"));
          }
        },
        "image/jpeg",
        CALIDAD_JPEG_AVATAR
      );
    };

    imagen.onerror = () => {
      URL.revokeObjectURL(urlTemporal);
      rechazar(new Error("El archivo no es una imagen válida"));
    };

    imagen.src = urlTemporal;
  });
}