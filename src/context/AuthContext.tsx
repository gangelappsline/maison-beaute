import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { demoProfiles } from '@/data/demo';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { Profile } from '@/lib/types';
import { readCollection, writeCollection } from '@/lib/utils';

interface AuthContextValue {
  user: Profile | null;
  session: Session | null;
  loading: boolean;
  isDemo: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: { nombre: string; email: string; password: string; telefono: string }) => Promise<{ needsEmailConfirmation: boolean }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (input: { nombre: string; telefono: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function fetchProfile(userId: string): Promise<Profile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function initialize() {
      if (!isSupabaseConfigured || !supabase) {
        const userId = localStorage.getItem('maison_demo_session');
        if (userId) {
          const profile = readCollection('profiles', demoProfiles).find((item) => item.id === userId) ?? null;
          if (mounted) setUser(profile);
        }
        if (mounted) setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      if (data.session?.user) {
        const profile = await fetchProfile(data.session.user.id);
        if (mounted) setUser(profile);
      }
      if (mounted) setLoading(false);
    }

    void initialize();

    if (supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
        setSession(nextSession);
        if (nextSession?.user) {
          const profile = await fetchProfile(nextSession.user.id);
          setUser(profile);
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }

    const syncDemoUser = () => {
      const userId = localStorage.getItem('maison_demo_session');
      setUser(userId ? readCollection('profiles', demoProfiles).find((item) => item.id === userId) ?? null : null);
    };
    window.addEventListener('maison-auth-change', syncDemoUser);
    window.addEventListener('storage', syncDemoUser);
    return () => {
      mounted = false;
      window.removeEventListener('maison-auth-change', syncDemoUser);
      window.removeEventListener('storage', syncDemoUser);
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (!password) throw new Error('Escribe tu contraseña.');
    if (!isSupabaseConfigured || !supabase) {
      const profile = readCollection('profiles', demoProfiles).find((item) => item.email.toLowerCase() === email.toLowerCase());
      if (!profile) throw new Error('No encontramos una cuenta con ese correo en el modo demo.');
      localStorage.setItem('maison_demo_session', profile.id);
      window.dispatchEvent(new Event('maison-auth-change'));
      setUser(profile);
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Correo o contraseña incorrectos.' : error.message);
  }, []);

  const register = useCallback(async (input: { nombre: string; email: string; password: string; telefono: string }) => {
    if (!isSupabaseConfigured || !supabase) {
      const profiles = readCollection('profiles', demoProfiles);
      if (profiles.some((profile) => profile.email.toLowerCase() === input.email.toLowerCase())) {
        throw new Error('Ya existe una cuenta con este correo.');
      }
      const profile: Profile = {
        id: `demo-${crypto.randomUUID()}`,
        nombre: input.nombre.trim(),
        email: input.email.trim().toLowerCase(),
        telefono: input.telefono.trim(),
        rol: 'client',
      };
      writeCollection('profiles', [...profiles, profile]);
      localStorage.setItem('maison_demo_session', profile.id);
      window.dispatchEvent(new Event('maison-auth-change'));
      setUser(profile);
      return { needsEmailConfirmation: false };
    }

    const { data, error } = await supabase.auth.signUp({
      email: input.email.trim(),
      password: input.password,
      options: {
        data: { nombre: input.nombre.trim(), telefono: input.telefono.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw new Error(error.message);
    return { needsEmailConfirmation: !data.session };
  }, []);

  const loginWithGoogle = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Google OAuth estará disponible al conectar Supabase.');
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) throw error;
  }, []);

  const logout = useCallback(async () => {
    if (supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    }
    localStorage.removeItem('maison_demo_session');
    window.dispatchEvent(new Event('maison-auth-change'));
    setUser(null);
    setSession(null);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('El envío de correos requiere conectar Supabase. En modo demo usa las cuentas de prueba.');
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    if (error) throw error;
  }, []);

  const refreshProfile = useCallback(async () => {
    const currentSession = session ?? (supabase ? (await supabase.auth.getSession()).data.session : null);
    const userId = currentSession?.user.id ?? localStorage.getItem('maison_demo_session');
    if (!userId) return;
    if (supabase) {
      setUser(await fetchProfile(userId));
    } else {
      setUser(readCollection('profiles', demoProfiles).find((profile) => profile.id === userId) ?? null);
    }
  }, [session]);

  const updateProfile = useCallback(async (input: { nombre: string; telefono: string }) => {
    if (!user) throw new Error('No hay una sesión activa.');
    if (supabase) {
      const { error } = await supabase.from('profiles').update({
        nombre: input.nombre.trim(),
        telefono: input.telefono.trim(),
      }).eq('id', user.id);
      if (error) throw error;
    } else {
      writeCollection('profiles', readCollection('profiles', demoProfiles).map((profile) =>
        profile.id === user.id ? { ...profile, nombre: input.nombre.trim(), telefono: input.telefono.trim() } : profile,
      ));
      window.dispatchEvent(new Event('maison-auth-change'));
    }
    await refreshProfile();
  }, [refreshProfile, user]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    session,
    loading,
    isDemo: !isSupabaseConfigured,
    isAdmin: user?.rol === 'admin',
    login,
    register,
    loginWithGoogle,
    logout,
    resetPassword,
    refreshProfile,
    updateProfile,
  }), [user, session, loading, login, register, loginWithGoogle, logout, resetPassword, refreshProfile, updateProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.');
  return context;
}

