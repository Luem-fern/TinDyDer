// Roles, login, registro, ID de usuario y recuperar ID o contraseña

// Roles y tablas
export const ROL_DM = "DM" as const;
export const ROL_JUGADOR = "Jugador" as const;
export const ROL_ADMIN = "Admin" as const;
export const TABLA_PERFILES = "perfiles";

// Validaciones
export const LONGITUD_MINIMA_PASSWORD = 6;
export const LONGITUD_MINIMA_USUARIO = 4;
export const LONGITUD_MAXIMA_USUARIO = 20;
export const PATRON_USUARIO = /^[a-z0-9_]+$/;

// Errores y funciones de Supabase
export const ERROR_CREDENCIALES_SUPABASE = "Invalid login credentials";
export const ERROR_EMAIL_NO_CONFIRMADO_SUPABASE = "Email not confirmed";
export const FUNCION_EMAIL_DE_USUARIO = "email_de_usuario";
export const FUNCION_USUARIO_DISPONIBLE = "usuario_disponible";
export const FUNCION_RECUPERAR_ID = "recuperar-id";
export const EVENTO_RECUPERAR_CONTRASENA = "PASSWORD_RECOVERY";

// Textos de botones y enlaces de login y registro
export const TEXTO_BOTON_REGISTRAR = "Registrarme";
export const TEXTO_BOTON_CARGANDO = "Creando cuenta...";
export const TEXTO_BOTON_INGRESAR = "Ingresar";
export const TEXTO_BOTON_INGRESANDO = "Ingresando...";
export const TEXTO_BOTON_SALIR = "Cerrar sesión";
export const TEXTO_IR_A_REGISTRO = "¿No tenés cuenta? Registrate";
export const TEXTO_IR_A_LOGIN = "¿Ya tenés cuenta? Ingresá";

// Textos de recuperar ID y contraseña
export const TEXTO_OLVIDE_CONTRASENA = "Olvidé mi contraseña";
export const TEXTO_OLVIDE_ID = "Olvidé mi ID";
export const TEXTO_TITULO_RECUPERAR_ID = "Recuperar ID";
export const TEXTO_TITULO_RECUPERAR_CONTRASENA = "Recuperar contraseña";
export const TEXTO_AYUDA_RECUPERAR_ID = "Poné el mail con el que te registraste y te mandamos tu ID.";
export const TEXTO_AYUDA_RECUPERAR_CONTRASENA = "Poné tu mail y te mandamos un link para crear una contraseña nueva.";
export const TEXTO_BOTON_ENVIANDO = "Enviando...";
export const TEXTO_VOLVER_A_INGRESAR = "Volver a ingresar";
export const TEXTO_TITULO_NUEVA_CONTRASENA = "Elegí una contraseña nueva";
export const TEXTO_BOTON_GUARDAR_CONTRASENA = "Guardar contraseña";

// Mensajes de login, registro y cuenta
export const MENSAJE_NOMBRE_VACIO = "Ingresá un nombre.";
export const MENSAJE_PASSWORD_CORTA = `La contraseña debe tener al menos ${LONGITUD_MINIMA_PASSWORD} caracteres.`;
export const MENSAJE_CUENTA_CREADA = "Te enviamos un mail de confirmación. Confirmá tu cuenta para empezar a usar la app.";
export const MENSAJE_CREDENCIALES_INCORRECTAS = "El ID o la contraseña no son correctos.";
export const MENSAJE_EMAIL_NO_CONFIRMADO = "Todavía no confirmaste tu mail. Revisá tu casilla y volvé a intentar.";

// Mensajes de ID de usuario
export const MENSAJE_USUARIO_VACIO = "Ingresá un ID de usuario.";
export const MENSAJE_USUARIO_INVALIDO = `El ID tiene que tener entre ${LONGITUD_MINIMA_USUARIO} y ${LONGITUD_MAXIMA_USUARIO} caracteres: letras sin acento, números o guion bajo.`;
export const MENSAJE_ID_EN_USO = "Ese ID ya lo usa otra persona. Probá con otro.";

// Mensajes de recuperar ID y contraseña
export const MENSAJE_FALTA_MAIL = "Escribí tu mail para seguir.";
export const MENSAJE_REVISA_MAIL = "Si el mail está registrado, te llegó tu ID. Revisá también la carpeta de spam.";
export const MENSAJE_LINK_CONTRASENA = "Te mandamos un link para cambiar tu contraseña. Revisá tu casilla.";
export const MENSAJE_ERROR_RECUPERAR = "No pudimos procesar el pedido. Probá de nuevo en un rato.";
export const MENSAJE_CONTRASENA_CAMBIADA = "Listo, la contraseña quedó guardada.";