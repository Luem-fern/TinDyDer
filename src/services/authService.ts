import { LARGO_MINIMO_PASSWORD } from "../constants/reglas";
import { supabase } from "../supabaseClient";
import type { CredencialesLogin } from "../types/CredencialesLogin";
import type { DatosRegistro } from "../types/DatosRegistro";
import type { Rol } from "../types/Rol";
import type { Usuario } from "../types/Usuario";

// Todos los usuarios nuevos arrancan como Jugador. El cambio a DM se hace después.
const ROL_INICIAL: Rol = "Jugador";

export async function obtenerPerfil(idAuth: string, email: string): Promise<Usuario> {
  const { data, error } = await supabase
    .from("perfiles")
    .select("id, nombre, rol")
    .eq("id", idAuth)
    .single();

  if (error || !data) {
    throw new Error("No encontramos el perfil de esta cuenta.");
  }

  return {
    id: data.id,
    nombre: data.nombre,
    email,
    rol: data.rol as Rol,
  };
}

export async function iniciarSesion(credenciales: CredencialesLogin): Promise<Usuario> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: credenciales.email.trim(),
    password: credenciales.password,
  });

  if (error || !data.user) {
    throw new Error("El email o la contraseña no coinciden.");
  }

  return obtenerPerfil(data.user.id, data.user.email ?? "");
}

function traducirErrorRegistro(mensajeOriginal: string): string {
  if (mensajeOriginal.includes("already registered")) {
    return "Ese email ya tiene una cuenta.";
  }
  if (mensajeOriginal.includes("Password")) {
    return `La contraseña necesita al menos ${LARGO_MINIMO_PASSWORD} caracteres.`;
  }
  return "No se pudo crear la cuenta. Intentá de nuevo.";
}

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
    throw new Error("No se pudo crear la cuenta.");
  }
  // Si Supabase pide confirmar el email, todavía no hay sesión.
  if (!data.session) {
    throw new Error("Te enviamos un mail para confirmar tu cuenta.");
  }

  // Usamos los datos que ya tenemos, sin consultar perfiles.
  return {
    id: data.user.id,
    nombre: datos.nombre.trim(),
    email: data.user.email ?? "",
    rol: ROL_INICIAL,
  };
}

export async function cerrarSesion(): Promise<void> {
  await supabase.auth.signOut();
}

export async function convertirseEnDm(): Promise<void> {
  const { error } = await supabase.rpc("convertirse_en_dm");

  if (error) {
    throw new Error("No pudimos cambiar tu rol. Probá de nuevo.");
  }
}