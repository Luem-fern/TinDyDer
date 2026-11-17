import type { MODALIDAD_VIRTUAL, MODALIDAD_PRESENCIAL } from "../../constants/mesa";


export type Modalidad = typeof MODALIDAD_VIRTUAL | typeof MODALIDAD_PRESENCIAL;