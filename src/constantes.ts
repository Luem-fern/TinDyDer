// src/constantes.ts

// Roles
export const ROL_DM = "DM" as const;
export const ROL_JUGADOR = "Jugador" as const;

// Modalidades de la mesa
export const MODALIDAD_VIRTUAL = "Virtual" as const;
export const MODALIDAD_PRESENCIAL = "Presencial" as const;

// Validaciones
export const LONGITUD_MINIMA_PASSWORD = 6;
export const MINIMO_JUGADORES_MESA = 2;
export const MAXIMO_JUGADORES_MESA = 10;
export const SIN_ELEMENTOS = 0;

// Base de datos
export const TABLA_MESAS = "mesas";
export const ERROR_CREDENCIALES_SUPABASE = "Invalid login credentials";

// Mensajes
export const MENSAJE_NOMBRE_VACIO = "Ingresá un nombre.";
export const MENSAJE_PASSWORD_CORTA = `La contraseña debe tener al menos ${LONGITUD_MINIMA_PASSWORD} caracteres.`;
export const MENSAJE_CUENTA_CREADA = "Te enviamos un mail de confirmación. Confirmá tu cuenta para empezar a usar la app.";
export const MENSAJE_CREDENCIALES_INCORRECTAS = "El ID o la contraseña no son correctos.";
export const MENSAJE_CAMPOS_MESA_VACIOS = "Completá todos los campos de la mesa.";
export const MENSAJE_CUPO_INVALIDO = `El cupo debe estar entre ${MINIMO_JUGADORES_MESA} y ${MAXIMO_JUGADORES_MESA} jugadores.`;
export const MENSAJE_FECHA_PASADA = "La fecha y hora tienen que ser futuras.";
export const MENSAJE_MESA_CREADA = "Mesa creada. Ya aparece en la lista.";
export const MENSAJE_SIN_MESAS = "Todavía no hay mesas creadas.";
export const MENSAJE_CARGANDO = "Cargando...";

// Textos de botones y enlaces
export const TEXTO_BOTON_REGISTRAR = "Registrarme";
export const TEXTO_BOTON_CARGANDO = "Creando cuenta...";
export const TEXTO_BOTON_INGRESAR = "Ingresar";
export const TEXTO_BOTON_INGRESANDO = "Ingresando...";
export const TEXTO_BOTON_CREAR_MESA = "Crear mesa";
export const TEXTO_BOTON_CREANDO_MESA = "Creando mesa...";
export const TEXTO_BOTON_SALIR = "Cerrar sesión";
export const TEXTO_IR_A_REGISTRO = "¿No tenés cuenta? Registrate";
export const TEXTO_IR_A_LOGIN = "¿Ya tenés cuenta? Ingresá";

// Estilos
export const COLOR_ERROR = "#b00020";

// Tablas y funciones nuevas
export const TABLA_MESA_JUGADORES = "mesa_jugadores";
export const TABLA_MENSAJES = "mensajes_mesa";
export const FUNCION_UNIRSE_MESA = "unirse_a_mesa";
export const ESQUEMA_PUBLICO = "public";
export const EVENTO_INSERT = "INSERT" as const;

// Textos de unión y chat
export const TEXTO_BOTON_UNIRSE = "Unirme";
export const TEXTO_BOTON_ENTRAR_CHAT = "Entrar al chat";
export const TEXTO_BOTON_VOLVER = "Volver a las mesas";
export const TEXTO_BOTON_ENVIAR = "Enviar";
export const TEXTO_PLACEHOLDER_MENSAJE = "Escribí un mensaje...";
export const MENSAJE_SIN_MENSAJES = "Todavía no hay mensajes. Escribí el primero.";

// ID de usuario
export const LONGITUD_MINIMA_USUARIO = 4;
export const LONGITUD_MAXIMA_USUARIO = 20;
export const PATRON_USUARIO = /^[a-z0-9_]+$/;

// Funciones de la base de datos
export const FUNCION_EMAIL_DE_USUARIO = "email_de_usuario";
export const FUNCION_USUARIO_DISPONIBLE = "usuario_disponible";

// Errores de Supabase que hay que traducir
export const ERROR_EMAIL_NO_CONFIRMADO_SUPABASE = "Email not confirmed";

// Mensajes de ID
export const MENSAJE_USUARIO_VACIO = "Ingresá un ID de usuario.";
export const MENSAJE_USUARIO_INVALIDO = `El ID tiene que tener entre ${LONGITUD_MINIMA_USUARIO} y ${LONGITUD_MAXIMA_USUARIO} caracteres: letras sin acento, números o guion bajo.`;
export const MENSAJE_ID_EN_USO = "Ese ID ya lo usa otra persona. Probá con otro.";
export const MENSAJE_EMAIL_NO_CONFIRMADO = "Todavía no confirmaste tu mail. Revisá tu casilla y volvé a intentar.";

// Borrar mesas y salir de ellas
export const TEXTO_BOTON_BORRAR_MESA = "Borrar mesa";
export const TEXTO_BOTON_BORRANDO = "Borrando...";
export const TEXTO_BOTON_SALIR_MESA = "Salir de la mesa";
export const TEXTO_BOTON_SALIENDO = "Saliendo...";
export const MENSAJE_CONFIRMAR_BORRAR_MESA = "¿Borrar esta mesa? Se pierden el chat y la lista de jugadores, y no hay forma de recuperarlos.";
export const MENSAJE_CONFIRMAR_SALIR_MESA = "¿Salir de esta mesa? Dejás de ver su chat, pero podés volver a unirte si queda lugar.";
export const MENSAJE_MESA_NO_BORRADA = "No pudimos borrar la mesa. Probá de nuevo en un momento.";
export const MENSAJE_SALIDA_NO_REGISTRADA = "No pudimos sacarte de la mesa. Probá de nuevo.";

// Fotos de las mesas
export const BUCKET_FOTOS_MESAS = "fotos-mesas";
export const TIPOS_IMAGEN_ACEPTADOS = "image/jpeg,image/png,image/webp";
export const TIPOS_IMAGEN_PERMITIDOS = TIPOS_IMAGEN_ACEPTADOS.split(",");
export const BYTES_POR_MEGABYTE = 1024 * 1024;
export const TAMANO_MAXIMO_FOTO_MEGABYTES = 5;

// Descripción de la mesa
export const LONGITUD_MAXIMA_DESCRIPCION = 500;

// Mensajes de la mesa
export const MENSAJE_DESCRIPCION_VACIA = "Contá en pocas palabras de qué va la mesa.";
export const MENSAJE_FOTO_TIPO_INVALIDO = "La foto tiene que ser JPG, PNG o WebP.";
export const MENSAJE_FOTO_MUY_PESADA = `La foto pesa demasiado. El máximo es de ${TAMANO_MAXIMO_FOTO_MEGABYTES} MB.`;
export const MENSAJE_FOTO_NO_SUBIDA = "No pudimos subir la foto. Probá de nuevo o creá la mesa sin foto.";

// Textos de la lista
export const TEXTO_TITULO_MIS_MESAS = "Mis mesas";
export const TEXTO_TITULO_OTRAS_MESAS = "Otras mesas";
export const TEXTO_TITULO_MESAS_DISPONIBLES = "Mesas disponibles";
export const TEXTO_SIN_MESAS_PROPIAS = "Todavía no creaste ninguna mesa.";
export const TEXTO_SIN_OTRAS_MESAS = "No hay mesas de otros DM por ahora.";
export const TEXTO_ALT_FOTO_MESA = "Foto de la mesa";

// Foto de la mesa en la lista
export const TAMANO_FOTO_MESA = "5cm";
export const AJUSTE_FOTO_MESA = "cover" as const;

// Roles y tablas
export const ROL_ADMIN = "Admin" as const;
export const TABLA_PERFILES = "perfiles";

// Tiempo para convertir fechas
export const MILISEGUNDOS_POR_MINUTO = 60 * 1000;
export const LARGO_FECHA_INPUT = 16;

// Recuperar ID y contraseña
export const FUNCION_RECUPERAR_ID = "recuperar-id";
export const EVENTO_RECUPERAR_CONTRASENA = "PASSWORD_RECOVERY";
export const TEXTO_OLVIDE_CONTRASENA = "Olvidé mi contraseña";
export const TEXTO_OLVIDE_ID = "Olvidé mi ID";
export const TEXTO_TITULO_RECUPERAR_ID = "Recuperar ID";
export const TEXTO_TITULO_RECUPERAR_CONTRASENA = "Recuperar contraseña";
export const TEXTO_AYUDA_RECUPERAR_ID = "Poné el mail con el que te registraste y te mandamos tu ID.";
export const TEXTO_AYUDA_RECUPERAR_CONTRASENA = "Poné tu mail y te mandamos un link para crear una contraseña nueva.";
export const TEXTO_BOTON_ENVIAR = "Enviar";
export const TEXTO_BOTON_ENVIANDO = "Enviando...";
export const TEXTO_VOLVER_A_INGRESAR = "Volver a ingresar";
export const TEXTO_TITULO_NUEVA_CONTRASENA = "Elegí una contraseña nueva";
export const TEXTO_BOTON_GUARDAR_CONTRASENA = "Guardar contraseña";
export const MENSAJE_FALTA_MAIL = "Escribí tu mail para seguir.";
export const MENSAJE_REVISA_MAIL = "Si el mail está registrado, te llegó tu ID. Revisá también la carpeta de spam.";
export const MENSAJE_LINK_CONTRASENA = "Te mandamos un link para cambiar tu contraseña. Revisá tu casilla.";
export const MENSAJE_ERROR_RECUPERAR = "No pudimos procesar el pedido. Probá de nuevo en un rato.";
export const MENSAJE_CONTRASENA_CAMBIADA = "Listo, la contraseña quedó guardada.";

// Edición de mesas
export const TEXTO_BOTON_EDITAR_MESA = "Editar";
export const TEXTO_BOTON_GUARDAR_CAMBIOS = "Guardar cambios";
export const TEXTO_BOTON_CANCELAR = "Cancelar";
export const TEXTO_BOTON_GUARDANDO = "Guardando...";
export const TEXTO_FOTO_NUEVA = "Cambiar foto (opcional)";
export const MENSAJE_MESA_NO_ACTUALIZADA = "No pudimos guardar los cambios. Probá de nuevo.";
export const TEXTO_TITULO_TODAS_LAS_MESAS = "Todas las mesas";