# MAISON BEAUTÉ

Salón de belleza y academia · React + Vite + TypeScript + Tailwind CSS + Supabase.

## Experiencia incluida

- Landing editorial con el logo de MAISON BEAUTÉ, Navbar responsive y Hero.
- Catálogo de servicios con filtros por categoría.
- Academia con listado y detalle de cursos.
- Reservas protegidas con selección de servicio, profesional, fecha y horarios disponibles.
- Registro, inicio de sesión, Google OAuth y recuperación de contraseña.
- Cuenta de clienta con perfil, citas e inscripciones.
- Panel administrativo con métricas y gestión de servicios, cursos, reservas y roles de usuario.
- Modo demostración automático cuando no hay variables de Supabase.

## Estructura

```text
maison-beaute/
├── public/images/              # Logo y fotografía de marca
├── src/
│   ├── components/
│   │   ├── admin/              # Layout y formularios del panel
│   │   ├── courses/            # Tarjetas e inscripción a cursos
│   │   ├── home/               # Hero y secciones de la landing
│   │   ├── layout/             # Navbar, Footer, rutas protegidas
│   │   ├── services/           # Tarjetas de servicios
│   │   └── ui/                 # Botones, campos, diálogos y feedback
│   ├── context/AuthContext.tsx # Sesión y perfil conectados a Supabase
│   ├── data/demo.ts            # Catálogo de demostración
│   ├── hooks/                  # Hooks de datos y autenticación
│   ├── lib/                    # Supabase, datos, utilidades y tipos
│   ├── pages/                  # Páginas públicas, privadas y admin
│   ├── schemas/                # Validaciones con Zod
│   └── styles/                 # Tailwind y estilos globales
├── supabase/
│   ├── schema.sql              # Tablas, RLS, funciones y Storage
│   ├── seed.sql                # Catálogo inicial
│   └── README.md               # Guía de configuración
├── .env.example
└── vite.config.ts
```

## Desarrollo local

```bash
npm install
cp .env.example .env
npm run dev
```

Sin `.env`, la aplicación funciona en **modo demostración** con almacenamiento local del navegador.

### Cuentas demo

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Clienta | `cliente@maisonbeaute.com` | `Cliente2026!` |
| Administradora | `admin@maisonbeaute.com` | `Maison2026!` |

En la pantalla de inicio de sesión puedes completar estas cuentas con un clic. En modo demo se acepta cualquier contraseña no vacía para una cuenta registrada; esta conducta se desactiva al conectar Supabase.

## Conectar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com).
2. Ejecuta `supabase/schema.sql` en el SQL Editor.
3. Opcionalmente ejecuta `supabase/seed.sql`.
4. Configura `.env` con la URL y la anon key.
5. Sigue `supabase/README.md` para activar Google OAuth y crear la primera administradora.
6. Reinicia Vite.

El bucket `maison-beaute` se crea automáticamente con el esquema. La lectura de imágenes es pública y solo administración puede subir, actualizar o eliminar archivos.

## Scripts

```bash
npm run dev        # Servidor de desarrollo
npm run build      # TypeScript + build de producción
npm run preview    # Vista previa del build
npm run typecheck  # Validación de tipos
```

## Rutas principales

| Ruta | Acceso | Descripción |
| --- | --- | --- |
| `/` | Público | Landing page |
| `/servicios` | Público | Catálogo y filtros |
| `/cursos` | Público | Academia |
| `/cursos/:courseId` | Público | Detalle y temario |
| `/reservas` | Clienta | Formulario de reserva |
| `/cuenta` | Sesión | Perfil, citas y cursos |
| `/admin` | Admin | Resumen |
| `/admin/servicios` | Admin | CRUD de servicios |
| `/admin/cursos` | Admin | CRUD de cursos |
| `/admin/reservas` | Admin | Gestión de reservas |
| `/admin/usuarios` | Admin | Consulta y roles |

## Pendientes de producción

- Sustituir teléfono, correo, redes y ubicación de ejemplo en `src/lib/constants.ts`.
- Confirmar precios, horarios y fechas de los cursos.
- Las cuentas se crean desde el registro público; el panel permite consultar usuarios y cambiar roles. La eliminación de usuarios de Auth debe realizarse desde Supabase por seguridad.
- Configurar un dominio personalizado y las URLs de redirección de OAuth.
- Revisar los textos legales y políticas de privacidad antes del lanzamiento.

## Identidad visual

- **Tipografía:** Playfair Display Variable y Montserrat Variable, alojadas localmente.
- **Paleta:** marfil `#FAF7F2`, negro tinta `#191917`, dorado `#B08D57`, nude `#D8BBA4`.
- **Animaciones:** Framer Motion con respeto a `prefers-reduced-motion`.
- **Imágenes:** recursos locales incluidos en `public/images`.
