import { z } from 'zod';

export const serviceSchema = z.object({
  nombre: z.string().trim().min(3, 'Escribe un nombre de al menos 3 caracteres.'),
  descripcion: z.string().trim().min(10, 'Añade una descripción de al menos 10 caracteres.'),
  precio: z.number().min(0, 'El precio no puede ser negativo.'),
  duracion: z.number().int().min(15, 'La duración mínima es de 15 minutos.'),
  categoria: z.string().min(1, 'Selecciona una categoría.'),
  imagen_url: z.string().min(1, 'Añade una imagen.'),
  activo: z.boolean(),
  destacado: z.boolean(),
});

export const courseSchema = z.object({
  titulo: z.string().trim().min(3, 'Escribe un título de al menos 3 caracteres.'),
  descripcion: z.string().trim().min(10, 'Añade una descripción de al menos 10 caracteres.'),
  precio: z.number().min(0, 'El precio no puede ser negativo.'),
  fecha_inicio: z.string().min(1, 'Selecciona una fecha de inicio.'),
  cupos_disponibles: z.number().int().min(0, 'Los cupos no pueden ser negativos.'),
  duracion: z.string().trim().min(3, 'Indica la duración.'),
  nivel: z.string().trim().min(2, 'Indica el nivel.'),
  imagen_url: z.string().min(1, 'Añade una imagen.'),
  temario: z.string().min(10, 'Añade al menos un tema al temario.'),
  activo: z.boolean(),
});

export const profileSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre completo.'),
  telefono: z.string().trim().min(10, 'Escribe un teléfono de al menos 10 dígitos.'),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
export type CourseFormValues = z.infer<typeof courseSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
