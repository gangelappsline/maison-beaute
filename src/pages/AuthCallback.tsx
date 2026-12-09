import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { Spinner } from '@/components/ui/Feedback';
import { useAuth } from '@/context/AuthContext';

export default function AuthCallback() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) navigate('/cuenta', { replace: true });
  }, [loading, user, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-5">
      <Logo />
      <Spinner label={loading ? 'Verificando tu sesión…' : 'Preparando tu cuenta…'} />
      {!loading && !user && (
        <div className="text-center">
          <p className="text-sm text-muted">No pudimos completar el inicio de sesión.</p>
          <button type="button" onClick={() => navigate('/login')} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">Intentar de nuevo <ArrowRight size={14} /></button>
        </div>
      )}
    </div>
  );
}
