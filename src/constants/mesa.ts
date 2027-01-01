
// Mesas: validaciones, textos, fotos, edición, borrado y salida

export const NOMBRE_FUNCION_UNIRSE = 'unirse-mesa'

// Modalidades y cupo
export const MODALIDAD_VIRTUAL = "Virtual" as const;
export const MODALIDAD_PRESENCIAL = "Presencial" as const;
export const MINIMO_JUGADORES_MESA = 2;
export const MAXIMO_JUGADORES_MESA = 10;

// Base de datos
export const TABLA_MESAS = "mesas";
export const TABLA_MESA_JUGADORES = "mesa_jugadores";

// Descripción
export const LONGITUD_MAXIMA_DESCRIPCION = 500;

// Fotos de las mesas
export const BUCKET_FOTOS_MESAS = "fotos-mesas";
export const TIPOS_IMAGEN_ACEPTADOS = "image/jpeg,image/png,image/webp";
export const TIPOS_IMAGEN_PERMITIDOS = TIPOS_IMAGEN_ACEPTADOS.split(",");
export const TAMANO_MAXIMO_FOTO_MEGABYTES = 5;
export const TAMANO_FOTO_MESA = "5cm";
export const AJUSTE_FOTO_MESA = "cover" as const;
export const TEXTO_ALT_FOTO_MESA = "Foto de la mesa";
export const TEXTO_FOTO_NUEVA = "Cambiar foto (opcional)";

// Textos de crear y editar mesa
export const TEXTO_BOTON_CREAR_MESA = "Crear mesa";
export const TEXTO_BOTON_CREANDO_MESA = "Creando mesa...";
export const TEXTO_BOTON_EDITAR_MESA = "Editar";
export const TEXTO_BOTON_GUARDAR_CAMBIOS = "Guardar cambios";
export const TEXTO_BOTON_GUARDANDO = "Guardando...";

// Textos de borrar mesa y salir de ella
export const TEXTO_BOTON_BORRAR_MESA = "Borrar mesa";
export const TEXTO_BOTON_BORRANDO = "Borrando...";
export const TEXTO_BOTON_SALIR_MESA = "Salir de la mesa";
export const TEXTO_BOTON_SALIENDO = "Saliendo...";

// Textos de la lista de mesas
export const TEXTO_TITULO_MIS_MESAS = "Mis mesas";
export const TEXTO_TITULO_OTRAS_MESAS = "Otras mesas";
export const TEXTO_TITULO_MESAS_DISPONIBLES = "Mesas disponibles";
export const TEXTO_TITULO_TODAS_LAS_MESAS = "Todas las mesas";
export const TEXTO_SIN_MESAS_PROPIAS = "Todavía no creaste ninguna mesa.";
export const TEXTO_SIN_OTRAS_MESAS = "No hay mesas de otros DM por ahora.";

// Mensajes de validación de la mesa
export const MENSAJE_CAMPOS_MESA_VACIOS = "Completá todos los campos de la mesa.";
export const MENSAJE_CUPO_INVALIDO = `El cupo debe estar entre ${MINIMO_JUGADORES_MESA} y ${MAXIMO_JUGADORES_MESA} jugadores.`;
export const MENSAJE_FECHA_PASADA = "La fecha y hora tienen que ser futuras.";
export const MENSAJE_DESCRIPCION_VACIA = "Contá en pocas palabras de qué va la mesa.";

// Mensajes de fotos
export const MENSAJE_FOTO_TIPO_INVALIDO = "La foto tiene que ser JPG, PNG o WebP.";
export const MENSAJE_FOTO_MUY_PESADA = `La foto pesa demasiado. El máximo es de ${TAMANO_MAXIMO_FOTO_MEGABYTES} MB.`;
export const MENSAJE_FOTO_NO_SUBIDA = "No pudimos subir la foto. Probá de nuevo o creá la mesa sin foto.";

// Mensajes de resultado de operaciones sobre mesas
export const MENSAJE_MESA_CREADA = "Mesa creada. Ya aparece en la lista.";
export const MENSAJE_SIN_MESAS = "Todavía no hay mesas creadas.";
export const MENSAJE_MESA_NO_ACTUALIZADA = "No pudimos guardar los cambios. Probá de nuevo.";
export const MENSAJE_CONFIRMAR_BORRAR_MESA = "¿Borrar esta mesa? Se pierden el chat y la lista de jugadores, y no hay forma de recuperarlos.";
export const MENSAJE_CONFIRMAR_SALIR_MESA = "¿Salir de esta mesa? Dejás de ver su chat, pero podés volver a unirte si queda lugar.";
export const MENSAJE_MESA_NO_BORRADA = "No pudimos borrar la mesa. Probá de nuevo en un momento.";
export const MENSAJE_SALIDA_NO_REGISTRADA = "No pudimos sacarte de la mesa. Probá de nuevo.";