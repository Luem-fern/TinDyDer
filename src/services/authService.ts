import { LARGO_MINIMO_PASSWORD } from "../constants/reglas";
import { supabase } from "../supabaseClient";
import type { CredencialesLogin } from "../types/CredencialesLogin";
import type { DatosRegistro } from "../types/DatosRegistro";
import type { Rol } from "../types/Rol";
import type { Usuario } from "../types/Usuario";

export async function obtenerPerfil(idAuth: string, email: string): Promise<Usuario> {
  const { data, error } = await supabase
    .from("perfiles")
    .select("id, usuario, nombre, rol")
    .eq("id", idAuth)
    .single();

  if (error || !data) {
    throw new Error("No encontramos el perfil de esta cuenta.");
  }

  return {
    id: data.id,
    idUsuario: data.usuario,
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
  return "No se pudo crear la cuenta. Revisá que el ID no esté en uso.";
}

export async function registrarUsuario(datos: DatosRegistro): Promise<Usuario> {
  const { data, error } = await supabase.auth.signUp({
    email: datos.email.trim(),
    password: datos.password,
    options: {
      data: {
        idUsuario: datos.idUsuario.trim(),
        nombre: datos.nombre.trim(),
        rol: datos.rol,
      },
    },
  });

  if (error) {
    throw new Error(traducirErrorRegistro(error.message));
  }
  if (!data.user) {
    throw new Error("No se pudo crear la cuenta.");
  }

  return obtenerPerfil(data.user.id, data.user.email ?? "");
}

export async function cerrarSesion(): Promise<void> {
  await supabase.auth.signOut();
}