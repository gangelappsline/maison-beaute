import { Search, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { Select } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/hooks/useCatalog';
import { updateProfileRole } from '@/lib/data';
import type { Role } from '@/lib/types';
import { formatDate, getErrorMessage } from '@/lib/utils';

export default function AdminUsers() {
  const { data, loading, error, reload } = useProfiles();
  const { user: currentUser } = useAuth();
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => data.filter((profile) => `${profile.nombre} ${profile.email}`.toLowerCase().includes(search.toLowerCase())), [data, search]);
  const onRoleChange = async (id: string, rol: Role) => {
    setUpdating(id);
    setActionError(null);
    try { await updateProfileRole(id, rol); reload(); } catch (err) { setActionError(getErrorMessage(err)); } finally { setUpdating(null); }
  };

  return (
    <div className="space-y-6">
      <div><h2 className="font-display text-3xl text-ink">Usuarios</h2><p className="mt-1 text-sm text-muted">Consulta la comunidad Maison y administra los permisos.</p></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-ink/[0.08] bg-white p-5"><UsersRound size={19} className="text-gold-dark" /><p className="mt-4 font-display text-3xl text-ink">{data.length}</p><p className="mt-1 text-[10px] text-muted">Usuarios registrados</p></div>
        <div className="rounded-2xl border border-ink/[0.08] bg-white p-5"><UserRound size={19} className="text-gold-dark" /><p className="mt-4 font-display text-3xl text-ink">{data.filter((profile) => profile.rol === 'client').length}</p><p className="mt-1 text-[10px] text-muted">Clientas</p></div>
        <div className="rounded-2xl border border-ink/[0.08] bg-white p-5"><ShieldCheck size={19} className="text-gold-dark" /><p className="mt-4 font-display text-3xl text-ink">{data.filter((profile) => profile.rol === 'admin').length}</p><p className="mt-1 text-[10px] text-muted">Administradoras</p></div>
      </div>
      {actionError && <Alert>{actionError}</Alert>}
      <div className="rounded-2xl border border-ink/[0.08] bg-white">
        <div className="flex flex-col gap-3 border-b border-ink/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="relative w-full sm:max-w-xs"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nombre o correo…" className="h-10 w-full rounded-xl border border-ink/10 bg-ivory/50 pl-9 pr-3 text-xs outline-none focus:border-gold" /></div><p className="text-[9px] leading-5 text-muted">Las cuentas se crean desde el registro público.</p></div>
        {loading ? <Spinner /> : error ? <div className="p-6"><Alert>{error}</Alert></div> : filtered.length === 0 ? <div className="p-6"><EmptyState title="No encontramos usuarios" description="Prueba con otro término de búsqueda." /></div> : <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead className="bg-cream/40 text-[8px] uppercase tracking-[0.15em] text-muted"><tr><th className="px-6 py-3 font-semibold">Usuario</th><th className="px-4 py-3 font-semibold">Teléfono</th><th className="px-4 py-3 font-semibold">Registro</th><th className="px-4 py-3 font-semibold">Rol</th></tr></thead><tbody className="divide-y divide-ink/5">{filtered.map((profile) => <tr key={profile.id} className="text-[11px]"><td className="px-6 py-4"><div className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream font-display text-sm text-gold-dark">{profile.nombre.charAt(0).toUpperCase()}</span><div><p className="font-semibold text-ink">{profile.nombre} {profile.id === currentUser?.id && <span className="ml-1 text-[8px] font-normal uppercase tracking-wider text-gold-dark">(tú)</span>}</p><p className="mt-1 text-[9px] text-muted">{profile.email}</p></div></div></td><td className="px-4 py-4 text-muted">{profile.telefono ?? '—'}</td><td className="px-4 py-4 text-muted">{profile.created_at ? formatDate(profile.created_at) : '—'}</td><td className="px-4 py-4"><Select value={profile.rol} disabled={updating === profile.id || profile.id === currentUser?.id} onChange={(event) => void onRoleChange(profile.id, event.target.value as Role)} className="h-9 min-w-[130px] rounded-lg py-1 text-[10px]"><option value="client">Clienta</option><option value="admin">Administradora</option></Select></td></tr>)}</tbody></table></div>}
      </div>
    </div>
  );
}
