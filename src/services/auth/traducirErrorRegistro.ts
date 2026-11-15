
import { LARGO_MINIMO_PASSWORD } from "../../constants/reglas";

const MENSAJE_EMAIL_EN_USO = "Ese email ya tiene una cuenta.";
const MENSAJE_REGISTRO_GENERICO = "No se pudo crear la cuenta. Intentá de nuevo.";

// Traduce los mensajes de error de Supabase a textos para el usuario.
export function traducirErrorRegistro(mensajeOriginal: string): string {
  if (mensajeOriginal.includes("already registered")) {
    return MENSAJE_EMAIL_EN_USO;
  }
  if (mensajeOriginal.includes("Password")) {
    return `La contraseña necesita al menos ${LARGO_MINIMO_PASSWORD} caracteres.`;
  }
  return MENSAJE_REGISTRO_GENERICO;
}