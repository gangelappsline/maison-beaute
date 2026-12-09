import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Field, Input } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { authErrorMessage } from '@/lib/auth';
import { registerSchema, type RegisterValues } from '@/schemas/auth';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const { register: registerField, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterValues) => {
    setError(null);
    try {
      const result = await register(values);
      if (result.needsEmailConfirmation) setNeedsConfirmation(true);
      else navigate('/cuenta', { replace: true });
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  return (
    <AuthShell title="Tu historia con Maison." subtitle="Crea tu cuenta y accede a reservas, cursos y beneficios pensados para ti.">
      {needsConfirmation ? (
        <div className="space-y-5">
          <Alert type="success">¡Casi listo! Revisa tu correo y confirma tu cuenta para comenzar.</Alert>
          <Button className="w-full" size="lg" onClick={() => navigate('/login')}>Ir a iniciar sesión <ArrowRight size={15} /></Button>
        </div>
      ) : (
        <>
          {error && <div className="mb-5"><Alert>{error}</Alert></div>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field label="Nombre completo" error={errors.nombre?.message} required><Input autoComplete="name" placeholder="Tu nombre" error={!!errors.nombre} {...registerField('nombre')} /></Field>
            <Field label="Correo electrónico" error={errors.email?.message} required><Input type="email" autoComplete="email" placeholder="tu@correo.com" error={!!errors.email} {...registerField('email')} /></Field>
            <Field label="Teléfono" error={errors.telefono?.message} required><Input type="tel" autoComplete="tel" placeholder="55 1234 5678" error={!!errors.telefono} {...registerField('telefono')} /></Field>
            <Field label="Contraseña" error={errors.password?.message} hint="Mínimo 8 caracteres, una mayúscula y un número." required>
              <div className="relative">
                <Input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Crea una contraseña" error={!!errors.password} className="pr-12" {...registerField('password')} />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-gold-dark">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </Field>
            <Field label="Confirmar contraseña" error={errors.confirmPassword?.message} required><Input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Repite tu contraseña" error={!!errors.confirmPassword} {...registerField('confirmPassword')} /></Field>
            <Button type="submit" size="lg" loading={isSubmitting} className="mt-2 w-full">Crear mi cuenta <ArrowRight size={15} /></Button>
          </form>
          <p className="mt-6 text-center text-xs text-muted">¿Ya tienes cuenta? <Link to="/login" className="font-semibold text-gold-dark hover:underline">Inicia sesión</Link></p>
        </>
      )}
    </AuthShell>
  );
}
