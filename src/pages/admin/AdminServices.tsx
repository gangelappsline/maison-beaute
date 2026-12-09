import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ServiceFormModal } from '@/components/admin/CatalogForms';
import { Button } from '@/components/ui/Button';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useServices } from '@/hooks/useCatalog';
import { deleteService } from '@/lib/data';
import type { Service } from '@/lib/types';
import { formatCurrency, formatDuration, getErrorMessage } from '@/lib/utils';

export default function AdminServices() {
  const { data, loading, error, reload } = useServices(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Service | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Service | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const filtered = useMemo(() => data.filter((service) => `${service.nombre} ${service.categoria}`.toLowerCase().includes(search.toLowerCase())), [data, search]);

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (service: Service) => { setEditing(service); setFormOpen(true); };
  const onDelete = async () => {
    if (!deleting) return;
    setDeleteLoading(true);
    setActionError(null);
    try { await deleteService(deleting.id); setDeleting(null); reload(); } catch (err) { setActionError(getErrorMessage(err)); } finally { setDeleteLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div><h2 className="font-display text-3xl text-ink">Servicios</h2><p className="mt-1 text-sm text-muted">Administra el catálogo que ven tus clientas.</p></div>
        <Button onClick={openCreate}><Plus size={15} /> Nuevo servicio</Button>
      </div>
      {actionError && <Alert>{actionError}</Alert>}
      <div className="rounded-2xl border border-ink/[0.08] bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-ink/[0.08] p-4 sm:px-6">
          <div className="relative w-full max-w-xs"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar servicio…" className="h-10 w-full rounded-xl border border-ink/10 bg-ivory/50 pl-9 pr-3 text-xs outline-none focus:border-gold" /></div>
          <span className="shrink-0 text-[10px] text-muted">{filtered.length} resultados</span>
        </div>
        {loading ? <Spinner /> : error ? <div className="p-6"><Alert>{error}</Alert></div> : filtered.length === 0 ? <div className="p-6"><EmptyState title="No hay servicios" description="Crea tu primer servicio para comenzar a recibir reservas." action={<Button onClick={openCreate}>Crear servicio</Button>} /></div> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="bg-cream/40 text-[8px] uppercase tracking-[0.15em] text-muted"><tr><th className="px-6 py-3 font-semibold">Servicio</th><th className="px-4 py-3 font-semibold">Categoría</th><th className="px-4 py-3 font-semibold">Precio</th><th className="px-4 py-3 font-semibold">Duración</th><th className="px-4 py-3 font-semibold">Estado</th><th className="px-6 py-3 text-right font-semibold">Acciones</th></tr></thead><tbody className="divide-y divide-ink/5">{filtered.map((service) => <tr key={service.id} className="text-[11px] transition hover:bg-cream/20"><td className="px-6 py-4"><div className="flex items-center gap-3"><img src={service.imagen_url} alt="" className="h-12 w-12 rounded-lg object-cover" /><div><p className="font-semibold text-ink">{service.nombre}</p><p className="mt-1 max-w-[220px] truncate text-[10px] text-muted">{service.descripcion}</p></div></div></td><td className="px-4 py-4 text-muted">{service.categoria}</td><td className="px-4 py-4 font-medium text-ink">{formatCurrency(service.precio)}</td><td className="px-4 py-4 text-muted">{formatDuration(service.duracion)}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-[8px] font-semibold uppercase tracking-wider ${service.activo ? 'bg-success/10 text-success' : 'bg-ink/5 text-muted'}`}>{service.activo ? 'Activo' : 'Oculto'}</span></td><td className="px-6 py-4"><div className="flex justify-end gap-1"><button type="button" onClick={() => openEdit(service)} aria-label={`Editar ${service.nombre}`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-gold-dark"><Pencil size={14} /></button><button type="button" onClick={() => setDeleting(service)} aria-label={`Eliminar ${service.nombre}`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-danger/10 hover:text-danger"><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>
        )}
      </div>
      <ServiceFormModal open={formOpen} service={editing} onClose={() => setFormOpen(false)} onSaved={reload} />
      <ConfirmDialog open={!!deleting} title="¿Eliminar este servicio?" description={`“${deleting?.nombre ?? ''}” se eliminará del catálogo. Esta acción no se puede deshacer.`} confirmLabel="Eliminar servicio" loading={deleteLoading} onConfirm={() => void onDelete()} onClose={() => setDeleting(null)} />
    </div>
  );
}
