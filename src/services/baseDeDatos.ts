import type { Mesa } from "../types/Mesa";
import type { UsuarioRegistrado } from "../types/UsuarioRegistrado";

// Datos de prueba. Se reemplaza por el backend cuando esté listo.
export const usuariosRegistrados: UsuarioRegistrado[] = [
  {
    id: "dm-prueba-1",
    idUsuario: "marta_dm",
    nombre: "Marta",
    email: "marta@ejemplo.com",
    rol: "DM",
    password: "secreto123",
  },
];

export const mesasGuardadas: Mesa[] = [
  {
    id: "mesa-prueba-1",
    tipoJuego: "Dungeons & Dragons 5e",
    maximoJugadores: 5,
    lugar: "Casa de Marta, Caballito",
    fechaHora: "2026-11-20T20:00",
    esVirtual: false,
    descripcion: "Campaña de fantasía oscura para personajes de nivel 3 a 5.",
    idDuenio: "dm-prueba-1",
    nombreDuenio: "Marta",
  },
];
