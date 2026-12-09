import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Field, Input } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { authErrorMessage } from '@/lib/auth';
import { loginSchema, type LoginValues } from '@/schemas/auth';
import { useForm } from 'react-hook-form';

export default function Login() {
  const { login, loginWithGoogle, isDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/cuenta';
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    setError(null);
    try {
      await login(values.email, values.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(authErrorMessage(err));
      setGoogleLoading(false);
    }
  };

  const fillDemo = (admin: boolean) => {
    setValue('email', admin ? 'admin@maisonbeaute.com' : 'cliente@maisonbeaute.com');
    setValue('password', admin ? 'Maison2026!' : 'Cliente2026!');
    setError(null);
  };

  return (
    <AuthShell title="Qué bueno verte." subtitle="Inicia sesión para reservar tu próxima experiencia y gestionar tus citas.">
      <Button type="button" variant="light" size="lg" className="w-full" onClick={handleGoogle} loading={googleLoading} disabled={isDemo}>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.23c1.89-1.74 2.99-4.3 2.99-7.36Z"/><path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.61-2.41l-3.23-2.51c-.9.6-2.04.96-3.38.96-2.61 0-4.82-1.76-5.61-4.12H3.05v2.59A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.39 13.92a6 6 0 0 1 0-3.84V7.49H3.05a10 10 0 0 0 0 9.02l3.34-2.59Z"/><path fill="#EA4335" d="M12 5.96c1.47 0 2.79.51 3.83 1.51l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.95 5.49l3.34 2.59C7.18 7.72 9.39 5.96 12 5.96Z"/></svg>
        Continuar con Google
      </Button>
      {isDemo && <p className="mt-2 text-center text-[10px] text-muted">Disponible al conectar Supabase</p>}

      <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-ink/10" /><span className="text-[9px] uppercase tracking-[0.18em] text-muted">o con tu correo</span><span className="h-px flex-1 bg-ink/10" /></div>

      {error && <div className="mb-5"><Alert>{error}</Alert></div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Field label="Correo electrónico" error={errors.email?.message} required>
          <Input type="email" autoComplete="email" placeholder="tu@correo.com" error={!!errors.email} {...register('email')} />
        </Field>
        <Field label="Contraseña" error={errors.password?.message} required>
          <div className="relative">
            <Input type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Tu contraseña" error={!!errors.password} className="pr-12" {...register('password')} />
            <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-gold-dark">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </div>
        </Field>
        <div className="flex justify-end"><Link to="/recuperar-contraseña" className="text-[11px] text-gold-dark hover:underline">¿Olvidaste tu contraseña?</Link></div>
        <Button type="submit" size="lg" loading={isSubmitting} className="w-full">Iniciar sesión <ArrowRight size={15} /></Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted">¿Aún no tienes cuenta? <Link to="/registro" className="font-semibold text-gold-dark hover:underline">Regístrate</Link></p>

      {isDemo && (
        <div className="mt-8 rounded-xl border border-gold/20 bg-cream/50 p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-dark">Modo demostración</p>
          <p className="mt-2 text-[11px] leading-5 text-muted">Explora la experiencia con una cuenta de prueba. La contraseña se completa automáticamente.</p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" variant="light" onClick={() => fillDemo(false)}>Cuenta clienta</Button>
            <Button size="sm" variant="light" onClick={() => fillDemo(true)}>Cuenta admin</Button>
          </div>
        </div>
      )}
    </AuthShell>
  );
}
