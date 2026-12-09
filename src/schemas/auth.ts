import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Escribe tu correo.').email('Escribe un correo válido.'),
  password: z.string().min(1, 'Escribe tu contraseña.'),
});

export const registerSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre completo.'),
  email: z.string().min(1, 'Escribe tu correo.').email('Escribe un correo válido.'),
  telefono: z.string().trim().min(10, 'Escribe un teléfono de al menos 10 dígitos.'),
  password: z.string().min(8, 'Usa al menos 8 caracteres.').regex(/[A-Z]/, 'Incluye al menos una mayúscula.').regex(/[0-9]/, 'Incluye al menos un número.'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden.',
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Escribe tu correo.').email('Escribe un correo válido.'),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
