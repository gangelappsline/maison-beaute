import { demoBookings, demoCourses, demoEnrollments, demoProfessionals, demoProfiles, demoServices } from '@/data/demo';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';
import type { Booking, BookingStatus, Course, Enrollment, Professional, Profile, Service } from '@/lib/types';
import { readCollection, writeCollection } from '@/lib/utils';

export async function getServices(includeInactive = false): Promise<Service[]> {
  if (!isSupabaseConfigured) {
    const services = readCollection('services', demoServices);
    return includeInactive ? services : services.filter((service) => service.activo);
  }

  let query = requireSupabase().from('services').select('*').order('created_at', { ascending: true });
  if (!includeInactive) query = query.eq('activo', true);
  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getService(id: string): Promise<Service | null> {
  if (!isSupabaseConfigured) {
    return readCollection('services', demoServices).find((service) => service.id === id && service.activo) ?? null;
  }
  const { data, error } = await requireSupabase().from('services').select('*').eq('id', id).eq('activo', true).maybeSingle();
  if (error) throw error;
  return data;
}

export async function getCourses(includeInactive = false): Promise<Course[]> {
  if (!isSupabaseConfigured) {
    const courses = readCollection('courses', demoCourses);
    return includeInactive ? courses : courses.filter((course) => course.activo);
  }

  let query = requireSupabase().from('courses').select('*').order('fecha_inicio', { ascending: true });
  if (!includeInactive) query = query.eq('activo', true);
  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getCourse(id: string): Promise<Course | null> {
  if (!isSupabaseConfigured) {
    return readCollection('courses', demoCourses).find((course) => course.id === id && course.activo) ?? null;
  }
  const { data, error } = await requireSupabase().from('courses').select('*').eq('id', id).eq('activo', true).maybeSingle();
  if (error) throw error;
  return data;
}

export async function getProfessionals(): Promise<Professional[]> {
  if (!isSupabaseConfigured) return readCollection('professionals', demoProfessionals).filter((item) => item.activo);
  const { data, error } = await requireSupabase().from('professionals').select('*').eq('activo', true).order('nombre');
  if (error) throw error;
  return data ?? [];
}

export async function getBookingsForUser(userId: string): Promise<Booking[]> {
  if (!isSupabaseConfigured) {
    return readCollection('bookings', demoBookings)
      .filter((booking) => booking.user_id === userId)
      .map((booking) => ({
        ...booking,
        service: readCollection('services', demoServices).find((service) => service.id === booking.service_id),
        professional: readCollection('professionals', demoProfessionals).find((professional) => professional.id === booking.professional_id),
      }))
      .sort((a, b) => `${b.fecha}T${b.hora}`.localeCompare(`${a.fecha}T${a.hora}`));
  }
  const { data, error } = await requireSupabase()
    .from('bookings')
    .select('*, service:services(*), professional:professionals(*)')
    .eq('user_id', userId)
    .order('fecha', { ascending: false })
    .order('hora', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAllBookings(): Promise<Booking[]> {
  if (!isSupabaseConfigured) {
    return readCollection('bookings', demoBookings).map((booking) => ({
      ...booking,
      service: readCollection('services', demoServices).find((service) => service.id === booking.service_id),
      professional: readCollection('professionals', demoProfessionals).find((professional) => professional.id === booking.professional_id),
      profile: readCollection('profiles', demoProfiles).find((profile) => profile.id === booking.user_id),
    }));
  }
  const { data, error } = await requireSupabase()
    .from('bookings')
    .select('*, service:services(*), professional:professionals(*), profile:profiles(*)')
    .order('fecha', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getBookedTimes(professionalId: string, date: string): Promise<string[]> {
  if (!isSupabaseConfigured) {
    return readCollection('bookings', demoBookings)
      .filter((booking) => booking.professional_id === professionalId && booking.fecha === date && booking.estado !== 'cancelada')
      .map((booking) => booking.hora.slice(0, 5));
  }
  const { data, error } = await requireSupabase()
    .from('bookings')
    .select('hora')
    .eq('professional_id', professionalId)
    .eq('fecha', date)
    .neq('estado', 'cancelada');
  if (error) throw error;
  return (data ?? []).map((item) => String(item.hora).slice(0, 5));
}

export async function createBooking(input: {
  userId: string;
  serviceId: string;
  professionalId: string;
  fecha: string;
  hora: string;
  notas?: string;
}): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().rpc('create_booking', {
      p_service_id: input.serviceId,
      p_professional_id: input.professionalId,
      p_fecha: input.fecha,
      p_hora: input.hora,
      p_notas: input.notas?.trim() || null,
    });
    if (error) throw error;
    return;
  }

  const bookings = readCollection('bookings', demoBookings);
  const conflict = bookings.some((booking) =>
    booking.professional_id === input.professionalId &&
    booking.fecha === input.fecha &&
    booking.hora.slice(0, 5) === input.hora &&
    booking.estado !== 'cancelada',
  );
  if (conflict) throw new Error('Ese horario ya no está disponible. Elige otra hora.');
  const id = `bkg-${crypto.randomUUID()}`;
  writeCollection('bookings', [...bookings, {
    id,
    user_id: input.userId,
    service_id: input.serviceId,
    professional_id: input.professionalId,
    fecha: input.fecha,
    hora: input.hora,
    estado: 'pendiente',
    notas: input.notas?.trim() || null,
    created_at: new Date().toISOString(),
  } satisfies Booking]);
}

export async function createBookingForUser(input: {
  userId: string;
  serviceId: string;
  professionalId: string;
  fecha: string;
  hora: string;
  notas?: string;
}): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('bookings').insert({
      user_id: input.userId,
      service_id: input.serviceId,
      professional_id: input.professionalId,
      fecha: input.fecha,
      hora: input.hora,
      estado: 'pendiente',
      notas: input.notas?.trim() || null,
    });
    if (error) throw error;
    return;
  }
  await createBooking(input);
}

export async function deleteBooking(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('bookings').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  writeCollection('bookings', readCollection('bookings', demoBookings).filter((booking) => booking.id !== id));
}

export async function cancelBooking(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('bookings').update({ estado: 'cancelada' }).eq('id', id);
    if (error) throw error;
    return;
  }
  const bookings = readCollection('bookings', demoBookings).map((booking) =>
    booking.id === id ? { ...booking, estado: 'cancelada' as const } : booking,
  );
  writeCollection('bookings', bookings);
}

export async function updateBookingStatus(id: string, estado: BookingStatus): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('bookings').update({ estado }).eq('id', id);
    if (error) throw error;
    return;
  }
  const bookings = readCollection('bookings', demoBookings).map((booking) =>
    booking.id === id ? { ...booking, estado } : booking,
  );
  writeCollection('bookings', bookings);
}

export async function saveService(service: Service): Promise<Service> {
  if (isSupabaseConfigured) {
    const payload = { ...service };
    if (payload.id.startsWith('new-')) {
      const insertPayload = {
        nombre: payload.nombre,
        descripcion: payload.descripcion,
        precio: payload.precio,
        duracion: payload.duracion,
        categoria: payload.categoria,
        imagen_url: payload.imagen_url,
        activo: payload.activo,
        destacado: payload.destacado,
      };
      const { data, error } = await requireSupabase().from('services').insert(insertPayload).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await requireSupabase().from('services').update(payload).eq('id', payload.id).select().single();
    if (error) throw error;
    return data;
  }
  const services = readCollection('services', demoServices);
  const saved = { ...service, id: service.id.startsWith('new-') ? `srv-${crypto.randomUUID()}` : service.id };
  const exists = services.some((item) => item.id === saved.id);
  writeCollection('services', exists ? services.map((item) => item.id === saved.id ? saved : item) : [...services, saved]);
  return saved;
}

export async function deleteService(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('services').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  writeCollection('services', readCollection('services', demoServices).filter((item) => item.id !== id));
}

export async function saveCourse(course: Course): Promise<Course> {
  if (isSupabaseConfigured) {
    const payload = { ...course };
    if (payload.id.startsWith('new-')) {
      const insertPayload = {
        titulo: payload.titulo,
        descripcion: payload.descripcion,
        precio: payload.precio,
        fecha_inicio: payload.fecha_inicio,
        cupos_disponibles: payload.cupos_disponibles,
        duracion: payload.duracion,
        nivel: payload.nivel,
        imagen_url: payload.imagen_url,
        temario: payload.temario,
        activo: payload.activo,
      };
      const { data, error } = await requireSupabase().from('courses').insert(insertPayload).select().single();
      if (error) throw error;
      return data;
    }
    const { data, error } = await requireSupabase().from('courses').update(payload).eq('id', payload.id).select().single();
    if (error) throw error;
    return data;
  }
  const courses = readCollection('courses', demoCourses);
  const saved = { ...course, id: course.id.startsWith('new-') ? `crs-${crypto.randomUUID()}` : course.id };
  const exists = courses.some((item) => item.id === saved.id);
  writeCollection('courses', exists ? courses.map((item) => item.id === saved.id ? saved : item) : [...courses, saved]);
  return saved;
}

export async function deleteCourse(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('courses').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  writeCollection('courses', readCollection('courses', demoCourses).filter((item) => item.id !== id));
}

export async function getProfiles(): Promise<Profile[]> {
  if (!isSupabaseConfigured) return readCollection('profiles', demoProfiles);
  const { data, error } = await requireSupabase().from('profiles').select('*').order('nombre');
  if (error) throw error;
  return data ?? [];
}

export async function updateProfileRole(id: string, rol: Profile['rol']): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().from('profiles').update({ rol }).eq('id', id);
    if (error) throw error;
    return;
  }
  writeCollection('profiles', readCollection('profiles', demoProfiles).map((profile) =>
    profile.id === id ? { ...profile, rol } : profile,
  ));
}

export async function getMyEnrollments(userId: string): Promise<Enrollment[]> {
  if (!isSupabaseConfigured) {
    return readCollection('enrollments', demoEnrollments)
      .filter((enrollment) => enrollment.user_id === userId)
      .map((enrollment) => ({
        ...enrollment,
        course: readCollection('courses', demoCourses).find((course) => course.id === enrollment.course_id),
      }));
  }
  const { data, error } = await requireSupabase()
    .from('enrollments')
    .select('*, course:courses(*)')
    .eq('user_id', userId)
    .order('fecha_inscripcion', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function enrollInCourse(courseId: string): Promise<void> {
  if (isSupabaseConfigured) {
    const { error } = await requireSupabase().rpc('enroll_in_course', { p_course_id: courseId });
    if (error) throw error;
    return;
  }
  const userId = localStorage.getItem('maison_demo_session');
  if (!userId) throw new Error('Inicia sesión para inscribirte.');
  const enrollments = readCollection('enrollments', demoEnrollments);
  if (enrollments.some((enrollment) => enrollment.user_id === userId && enrollment.course_id === courseId)) {
    throw new Error('Ya estás inscrita en este curso.');
  }
  const courses = readCollection('courses', demoCourses);
  const course = courses.find((item) => item.id === courseId);
  if (!course || course.cupos_disponibles < 1) throw new Error('No hay cupos disponibles.');
  writeCollection('enrollments', [...enrollments, {
    id: `enr-${crypto.randomUUID()}`,
    user_id: userId,
    course_id: courseId,
    fecha_inscripcion: new Date().toISOString().slice(0, 10),
  } satisfies Enrollment]);
  writeCollection('courses', courses.map((item) =>
    item.id === courseId ? { ...item, cupos_disponibles: item.cupos_disponibles - 1 } : item,
  ));
}

export async function uploadImage(file: File, folder: 'services' | 'courses'): Promise<string> {
  if (!isSupabaseConfigured) {
    if (file.size > 1_500_000) throw new Error('Para el modo demo, elige una imagen menor a 1.5 MB.');
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
      reader.readAsDataURL(file);
    });
  }
  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await requireSupabase().storage.from('maison-beaute').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;
  const { data } = requireSupabase().storage.from('maison-beaute').getPublicUrl(path);
  return data.publicUrl;
}
