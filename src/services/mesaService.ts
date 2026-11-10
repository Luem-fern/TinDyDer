import type { Mesa } from "../types/Mesa";
import type { NuevaMesa } from "../types/NuevaMesa";
import type { Usuario } from "../types/Usuario";
import { mesasGuardadas } from "./baseDeDatos";
import { pausar } from "./pausa";

function obtenerMesaPropia(idMesa: string, duenio: Usuario): Mesa {
  const mesaBuscada = mesasGuardadas.find((mesa) => mesa.id === idMesa);
  if (!mesaBuscada) {
    throw new Error("Esa mesa ya no existe.");
  }
  if (mesaBuscada.idDuenio !== duenio.id) {
    throw new Error("Solo el DM que creó la mesa puede modificarla.");
  }
  return mesaBuscada;
}

export async function listarMesas(): Promise<Mesa[]> {
  await pausar();
  return [...mesasGuardadas];
}

export async function obtenerMesa(idMesa: string): Promise<Mesa | undefined> {
  await pausar();
  return mesasGuardadas.find((mesa) => mesa.id === idMesa);
}

export async function crearMesa(nuevaMesa: NuevaMesa, duenio: Usuario): Promise<Mesa> {
  if (duenio.rol !== "DM") {
    throw new Error("Solo los DM pueden crear mesas.");
  }
  await pausar();
  const mesaCreada: Mesa = {
    ...nuevaMesa,
    id: crypto.randomUUID(),
    idDuenio: duenio.id,
    nombreDuenio: duenio.nombre,
  };
  mesasGuardadas.push(mesaCreada);
  return mesaCreada;
}

export async function actualizarMesa(
  idMesa: string,
  cambios: NuevaMesa,
  duenio: Usuario
): Promise<Mesa> {
  await pausar();
  const mesaPropia = obtenerMesaPropia(idMesa, duenio);
  Object.assign(mesaPropia, cambios);
  return mesaPropia;
}

export async function borrarMesa(idMesa: string, duenio: Usuario): Promise<void> {
  await pausar();
  const mesaPropia = obtenerMesaPropia(idMesa, duenio);
  const indiceMesa = mesasGuardadas.indexOf(mesaPropia);
  mesasGuardadas.splice(indiceMesa, 1);
}
