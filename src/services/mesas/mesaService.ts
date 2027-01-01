
import { supabase } from '../../supabaseClient'
import { NOMBRE_FUNCION_UNIRSE } from '../../constants/mesa'

export async function unirseAMesa(mesaId: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke(NOMBRE_FUNCION_UNIRSE, {
    body: { mesa_id: mesaId },
  })

  if (error) {
    const respuestaError = error.context as Response | undefined
    const detalle = await respuestaError?.json().catch(() => null)
    throw new Error(detalle?.error ?? 'No pudimos anotarte. Probá de nuevo.')
  }

  return data.mensaje as string
}