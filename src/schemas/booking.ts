import { z } from 'zod';
import { getTodayISO } from '@/lib/utils';

export const bookingSchema = z.object({
  serviceId: z.string().min(1, 'Selecciona un servicio.'),
  professionalId: z.string().min(1, 'Selecciona una profesional.'),
  fecha: z.string().min(1, 'Selecciona una fecha.').refine((value) => value >= getTodayISO(), 'Elige una fecha futura.'),
  hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Selecciona un horario.'),
  notas: z.string().max(500, 'Máximo 500 caracteres.').optional(),
}).refine((data) => new Date(`${data.fecha}T12:00:00`).getDay() !== 0, {
  message: 'Los domingos no abrimos. Elige otro día.',
  path: ['fecha'],
});

export type BookingValues = z.infer<typeof bookingSchema>;
