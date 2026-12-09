import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, MailCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Field, Input } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { authErrorMessage } from '@/lib/auth';
import { forgotPasswordSchema, type ForgotPasswordValues } from '@/schemas/auth';

export default function ForgotPassword() {
  const { resetPassword, isDemo } = useAuth();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (values: ForgotPasswordValues) => {
    setError(null);
    try {
      await resetPassword(values.email);
      setSent(true);
    } catch (err) {
      setError(authErrorMessage(err));
    }
  };

  return (
    <AuthShell title="Recupera el acceso." subtitle="Escribe el correo asociado a tu cuenta y te enviaremos un enlace para restablecer tu contraseña.">
      {sent ? (
        <div className="space-y-6 text-center">
          <MailCheck size={48} className="mx-auto text-success" strokeWidth={1.2} />
          <Alert type="success">Si existe una cuenta con ese correo, recibirás las instrucciones en unos minutos.</Alert>
          <ButtonLink to="/login" size="lg" className="w-full">Volver a iniciar sesión</ButtonLink>
        </div>
      ) : (
        <>
          {error && <div className="mb-5"><Alert>{error}</Alert></div>}
          {isDemo && <div className="mb-5"><Alert type="info">En modo demo no se envían correos. Conecta Supabase para activar esta función.</Alert></div>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Field label="Correo electrónico" error={errors.email?.message} required><Input type="email" autoComplete="email" placeholder="tu@correo.com" error={!!errors.email} {...register('email')} /></Field>
            <Button type="submit" size="lg" loading={isSubmitting} className="w-full">Enviar enlace <ArrowRight size={15} /></Button>
          </form>
          <p className="mt-6 text-center text-xs text-muted"><Link to="/login" className="font-semibold text-gold-dark hover:underline">Regresar a iniciar sesión</Link></p>
        </>
      )}
    </AuthShell>
  );
}
