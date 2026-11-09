
import type { ROL_DM, ROL_JUGADOR, ROL_ADMIN } from "../constantes";

export type Rol = typeof ROL_DM | typeof ROL_JUGADOR | typeof ROL_ADMIN;