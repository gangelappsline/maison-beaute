-- =============================================================
-- MAISON BEAUTÉ · Esquema de Supabase
-- Ejecutar este archivo en el SQL Editor de Supabase.
-- =============================================================

create extension if not exists pgcrypto;

-- ---------- Perfiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null check (char_length(trim(nombre)) >= 2),
  email text not null unique,
  rol text not null default 'client' check (rol in ('client', 'admin')),
  telefono text,
  created_at timestamptz not null default now()
);

-- ---------- Funciones de seguridad ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and rol = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, nombre, email, telefono, rol)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nombre'), ''), split_part(new.email, '@', 1)),
    new.email,
    nullif(trim(new.raw_user_meta_data ->> 'telefono'), ''),
    'client'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------- Profesionales ----------
create table if not exists public.professionals (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  especialidad text not null,
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Servicios ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text not null,
  precio numeric(10, 2) not null check (precio >= 0),
  duracion integer not null check (duracion > 0),
  categoria text not null check (categoria in ('Cabello', 'Uñas', 'Maquillaje', 'Faciales')),
  imagen_url text not null,
  activo boolean not null default true,
  destacado boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Cursos ----------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text not null,
  precio numeric(10, 2) not null check (precio >= 0),
  fecha_inicio date not null,
  cupos_disponibles integer not null default 0 check (cupos_disponibles >= 0),
  duracion text not null,
  nivel text not null default 'Todos los niveles',
  imagen_url text not null,
  temario text[] not null default '{}',
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Reservas ----------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete restrict,
  professional_id uuid not null references public.professionals(id) on delete restrict,
  fecha date not null,
  hora time not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'confirmada', 'cancelada')),
  notas text check (notas is null or char_length(notas) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_idx on public.bookings(user_id);
create index if not exists bookings_date_idx on public.bookings(fecha, hora);
create index if not exists bookings_professional_date_idx on public.bookings(professional_id, fecha);
create unique index if not exists bookings_no_overlap_idx
  on public.bookings(professional_id, fecha, hora)
  where estado <> 'cancelada';

-- ---------- Inscripciones ----------
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete restrict,
  fecha_inscripcion date not null default current_date,
  unique (user_id, course_id)
);

create index if not exists enrollments_user_idx on public.enrollments(user_id);

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.professionals enable row level security;
alter table public.services enable row level security;
alter table public.courses enable row level security;
alter table public.bookings enable row level security;
alter table public.enrollments enable row level security;

-- Perfiles: cada persona ve y actualiza solo su perfil. Admin ve todos.
create policy "profiles_select_own_or_admin" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid() and rol = 'client');

create policy "profiles_admin_all" on public.profiles
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Profesionales: catálogo público de activos; administración total.
create policy "professionals_public_select" on public.professionals
  for select to anon, authenticated
  using (activo or public.is_admin());

create policy "professionals_admin_write" on public.professionals
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Servicios: lectura pública de activos; escritura solo admin.
create policy "services_public_select" on public.services
  for select to anon, authenticated
  using (activo or public.is_admin());

create policy "services_admin_insert" on public.services
  for insert to authenticated
  with check (public.is_admin());

create policy "services_admin_update" on public.services
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "services_admin_delete" on public.services
  for delete to authenticated
  using (public.is_admin());

-- Cursos: lectura pública de activos; escritura solo admin.
create policy "courses_public_select" on public.courses
  for select to anon, authenticated
  using (activo or public.is_admin());

create policy "courses_admin_insert" on public.courses
  for insert to authenticated
  with check (public.is_admin());

create policy "courses_admin_update" on public.courses
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "courses_admin_delete" on public.courses
  for delete to authenticated
  using (public.is_admin());

-- Reservas: la clienta ve y gestiona las suyas; admin ve todas.
create policy "bookings_select_own_or_admin" on public.bookings
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "bookings_insert_own" on public.bookings
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "bookings_cancel_own" on public.bookings
  for update to authenticated
  using (user_id = auth.uid() and estado in ('pendiente', 'confirmada'))
  with check (user_id = auth.uid() and estado = 'cancelada');

create policy "bookings_admin_all" on public.bookings
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Inscripciones: una inscripción por persona y curso.
create policy "enrollments_select_own_or_admin" on public.enrollments
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "enrollments_insert_own" on public.enrollments
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "enrollments_admin_all" on public.enrollments
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------- Reserva atómica ----------
create or replace function public.create_booking(
  p_service_id uuid,
  p_professional_id uuid,
  p_fecha date,
  p_hora time,
  p_notas text default null
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_booking_id uuid;
begin
  if v_user_id is null then
    raise exception 'Debes iniciar sesión para reservar.';
  end if;

  if p_fecha < current_date then
    raise exception 'La fecha debe ser actual o futura.';
  end if;

  if not exists (select 1 from public.services where id = p_service_id and activo) then
    raise exception 'El servicio no está disponible.';
  end if;

  if not exists (select 1 from public.professionals where id = p_professional_id and activo) then
    raise exception 'La profesional no está disponible.';
  end if;

  insert into public.bookings (user_id, service_id, professional_id, fecha, hora, estado, notas)
  values (v_user_id, p_service_id, p_professional_id, p_fecha, p_hora, 'pendiente', nullif(trim(p_notas), ''))
  returning id into v_booking_id;

  return v_booking_id;
end;
$$;

revoke all on function public.create_booking(uuid, uuid, date, time, text) from public;
grant execute on function public.create_booking(uuid, uuid, date, time, text) to authenticated;

-- ---------- Inscripción atómica con control de cupos ----------
create or replace function public.enroll_in_course(p_course_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_enrollment_id uuid;
begin
  if v_user_id is null then
    raise exception 'Debes iniciar sesión para inscribirte.';
  end if;

  if exists (select 1 from public.enrollments where user_id = v_user_id and course_id = p_course_id) then
    raise exception 'Ya estás inscrita en este curso.';
  end if;

  if not exists (select 1 from public.courses where id = p_course_id and activo and cupos_disponibles > 0) then
    raise exception 'No hay cupos disponibles.';
  end if;

  insert into public.enrollments (user_id, course_id)
  values (v_user_id, p_course_id)
  returning id into v_enrollment_id;

  update public.courses
  set cupos_disponibles = cupos_disponibles - 1
  where id = p_course_id;

  return v_enrollment_id;
end;
$$;

revoke all on function public.enroll_in_course(uuid) from public;
grant execute on function public.enroll_in_course(uuid) to authenticated;

-- ---------- Storage de imágenes ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'maison-beaute',
  'maison-beaute',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

create policy "maison_images_public_read" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'maison-beaute');

create policy "maison_images_admin_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'maison-beaute' and public.is_admin());

create policy "maison_images_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'maison-beaute' and public.is_admin())
  with check (bucket_id = 'maison-beaute' and public.is_admin());

create policy "maison_images_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'maison-beaute' and public.is_admin());

-- ---------- Permisos base ----------
grant usage on schema public to anon, authenticated;
grant select on public.professionals, public.services, public.courses to anon;
grant select, insert, update, delete on public.profiles, public.professionals, public.services, public.courses, public.bookings, public.enrollments to authenticated;
