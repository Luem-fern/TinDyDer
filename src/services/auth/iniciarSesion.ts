
import { supabase } from "../../supabaseClient";
import type { CredencialesLogin } from "../../types/CredencialesLogin";
import type { Usuario } from "../../tipos/usuario/Usuario";
import { obtenerPerfil } from "./obtenerPerfil";

const MENSAJE_CREDENCIALES = "El email o la contraseña no coinciden.";

export async function iniciarSesion(credenciales: CredencialesLogin): Promise<Usuario> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: credenciales.email.trim(),
    password: credenciales.password,
  });

  if (error || !data.user) {
    throw new Error(MENSAJE_CREDENCIALES);
  }

  return obtenerPerfil(data.user.id, data.user.email ?? "");
}