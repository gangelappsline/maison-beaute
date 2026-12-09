import { getErrorMessage } from '@/lib/utils';

export function authErrorMessage(error: unknown) {
  const message = getErrorMessage(error);
  const translations: Record<string, string> = {
    'Email not confirmed': 'Confirma tu correo antes de iniciar sesión.',
    'User already registered': 'Este correo ya está registrado. Intenta iniciar sesión.',
    'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
  };
  return translations[message] ?? message;
}
