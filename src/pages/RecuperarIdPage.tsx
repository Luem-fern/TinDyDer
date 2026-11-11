
import { useState, type FormEvent } from "react";
import { supabase } from "../supabaseClient";

export function RecuperarIdPage() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    await supabase.functions.invoke("recuperar-id", { body: { email } });
    // Mostramos lo mismo haya o no error, para no dar pistas.
    setEnviado(true);
    setCargando(false);
  }

  if (enviado) {
    return (
      <section className="pantalla pantalla--centrada">
        <p>Si el email está registrado, te enviamos tu ID de usuario. Revisá tu bandeja de entrada.</p>
      </section>
    );
  }

  return (
    <section className="pantalla pantalla--centrada">
      <h1 className="titulo-principal">Recuperar ID</h1>
      <p className="bajada">Ingresá el email de tu cuenta y te mandamos tu ID.</p>

      <form className="formulario" onSubmit={manejarEnvio}>
        <label className="campo">
          <span>Email</span>
          <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} />
        </label>
        <button type="submit" className="boton boton--principal" disabled={cargando}>
          {cargando ? "Enviando…" : "Enviar mi ID"}
        </button>
      </form>
    </section>
  );
}