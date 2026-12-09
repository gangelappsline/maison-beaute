export type Role = 'client' | 'admin';
export type BookingStatus = 'pendiente' | 'confirmada' | 'cancelada';

export interface Profile {
  id: string;
  nombre: string;
  email: string;
  rol: Role;
  telefono: string | null;
  created_at?: string;
}

export interface Service {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: number;
  categoria: string;
  imagen_url: string;
  activo: boolean;
  destacado: boolean;
  created_at?: string;
}

export interface Course {
  id: string;
  titulo: string;
  descripcion: string;
  precio: number;
  fecha_inicio: string;
  cupos_disponibles: number;
  duracion: string;
  nivel: string;
  imagen_url: string;
  temario: string[];
  activo: boolean;
  created_at?: string;
}

export interface Professional {
  id: string;
  nombre: string;
  especialidad: string;
  activo: boolean;
}

export interface Booking {
  id: string;
  user_id: string;
  service_id: string;
  professional_id: string;
  fecha: string;
  hora: string;
  estado: BookingStatus;
  notas: string | null;
  created_at?: string;
  service?: Service;
  professional?: Professional;
  profile?: Profile;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  fecha_inscripcion: string;
  course?: Course;
}

export interface Testimonial {
  id: string;
  nombre: string;
  texto: string;
  servicio: string;
  rating: number;
}

export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile };
      services: { Row: Service };
      courses: { Row: Course };
      professionals: { Row: Professional };
      bookings: { Row: Booking };
      enrollments: { Row: Enrollment };
    };
  };
}
