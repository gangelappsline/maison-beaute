# Supabase · MAISON BEAUTÉ

## Orden de configuración

1. Crea un proyecto en Supabase.
2. Abre **SQL Editor** y ejecuta `schema.sql`.
3. Ejecuta `seed.sql` si deseas cargar el catálogo inicial.
4. Copia `.env.example` a `.env` y completa:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Reinicia el servidor de Vite.

## Autenticación

En **Authentication → Providers**:

- Activa **Email**.
- Activa **Google** y registra el Client ID y Client Secret de Google Cloud.
- Agrega esta URL a **Redirect URLs**:
  - `http://localhost:5173/auth/callback` para desarrollo.
  - `https://tu-dominio.com/auth/callback` para producción.
- En **URL Configuration**, usa el dominio de producción como Site URL.

El trigger `handle_new_user` crea automáticamente un perfil con rol `client`.

## Crear la primera administradora

1. Registra una cuenta desde `/registro`.
2. Confirma el correo si Supabase lo solicita.
3. Ejecuta en el SQL Editor, sustituyendo el correo:

```sql
update public.profiles
set rol = 'admin'
where email = 'tu-correo@ejemplo.com';
```

4. Cierra sesión y vuelve a iniciar sesión para refrescar el perfil.

## Storage

El esquema crea el bucket público `maison-beaute` con un límite de 5 MB por archivo. Las políticas permiten lectura pública y escritura únicamente a administradoras.

Las imágenes iniciales usan rutas locales de `public/images` para que el catálogo funcione sin storage. Al subir imágenes desde el panel se guardarán en:

- `services/`
- `courses/`

## Seguridad

- RLS está habilitado en todas las tablas.
- `is_admin()` usa `security definer` para evitar recursión en las políticas.
- Las clientas solo pueden ver y cancelar sus propias reservas.
- El índice único parcial evita que una profesional tenga dos reservas activas en el mismo horario.
- `create_booking()` valida servicio, profesional y fecha antes de insertar.
- `enroll_in_course()` evita duplicados y descuenta cupos en la misma transacción.
- Nunca expongas `service_role` en el navegador. El frontend solo debe usar la anon key.
