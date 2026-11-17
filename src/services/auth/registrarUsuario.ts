
import { LARGO_MINIMO_PASSWORD } from "../../constants/reglas";
import { supabase } from "../../supabaseClient";
import type { DatosRegistro } from "../../types/DatosRegistro";
import type { Rol } from "../../tipos/usuario/Rol";
import type { Usuario } from "../../tipos/usuario/Usuario";
import { traducirErrorRegistro } from "./traducirErrorRegistro";

// Todos los usuarios nuevos arrancan como Jugador. El cambio a DM se hace después.
const ROL_INICIAL: Rol = "Jugador";
const MENSAJE_CONFIRMAR_EMAIL = "Te enviamos un mail para confirmar tu cuenta.";
const MENSAJE_NO_CREADA = "No se pudo crear la cuenta.";

export async function registrarUsuario(datos: DatosRegistro): Promise<Usuario> {
  const { data, error } = await supabase.auth.signUp({
    email: datos.email.trim(),
    password: datos.password,
    options: {
      data: {
        nombre: datos.nombre.trim(),
      },
    },
  });

  if (error) {
    throw new Error(traducirErrorRegistro(error.message));
  }
  if (!data.user) {
    throw new Error(MENSAJE_NO_CREADA);
  }
  // Si Supabase pide confirmar el email, todavía no hay sesión.
  if (!data.session) {
    throw new Error(MENSAJE_CONFIRMAR_EMAIL);
  }

  return {
    id: data.user.id,
    nombre: datos.nombre.trim(),
    email: data.user.email ?? "",
    rol: ROL_INICIAL,
    esAdmin: false, 
  };
}