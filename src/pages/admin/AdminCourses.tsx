import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseFormModal } from '@/components/admin/CatalogForms';
import { Button } from '@/components/ui/Button';
import { Alert, EmptyState, Spinner } from '@/components/ui/Feedback';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useCourses } from '@/hooks/useCatalog';
import { deleteCourse } from '@/lib/data';
import type { Course } from '@/lib/types';
import { formatCurrency, formatDate, getErrorMessage } from '@/lib/utils';

export default function AdminCourses() {
  const { data, loading, error, reload } = useCourses(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Course | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Course | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const filtered = useMemo(() => data.filter((course) => `${course.titulo} ${course.nivel}`.toLowerCase().includes(search.toLowerCase())), [data, search]);
  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (course: Course) => { setEditing(course); setFormOpen(true); };
  const onDelete = async () => {
    if (!deleting) return;
    setDeleteLoading(true);
    setActionError(null);
    try { await deleteCourse(deleting.id); setDeleting(null); reload(); } catch (err) { setActionError(getErrorMessage(err)); } finally { setDeleteLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="font-display text-3xl text-ink">Cursos</h2><p className="mt-1 text-sm text-muted">Gestiona la oferta académica de Maison.</p></div><Button onClick={openCreate}><Plus size={15} /> Nuevo curso</Button></div>
      {actionError && <Alert>{actionError}</Alert>}
      <div className="rounded-2xl border border-ink/[0.08] bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-ink/[0.08] p-4 sm:px-6"><div className="relative w-full max-w-xs"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar curso…" className="h-10 w-full rounded-xl border border-ink/10 bg-ivory/50 pl-9 pr-3 text-xs outline-none focus:border-gold" /></div><span className="shrink-0 text-[10px] text-muted">{filtered.length} resultados</span></div>
        {loading ? <Spinner /> : error ? <div className="p-6"><Alert>{error}</Alert></div> : filtered.length === 0 ? <div className="p-6"><EmptyState title="No hay cursos" description="Publica tu primer curso y comienza a formar nuevas profesionales." action={<Button onClick={openCreate}>Crear curso</Button>} /></div> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left"><thead className="bg-cream/40 text-[8px] uppercase tracking-[0.15em] text-muted"><tr><th className="px-6 py-3 font-semibold">Curso</th><th className="px-4 py-3 font-semibold">Inicio</th><th className="px-4 py-3 font-semibold">Precio</th><th className="px-4 py-3 font-semibold">Cupos</th><th className="px-4 py-3 font-semibold">Estado</th><th className="px-6 py-3 text-right font-semibold">Acciones</th></tr></thead><tbody className="divide-y divide-ink/5">{filtered.map((course) => <tr key={course.id} className="text-[11px] transition hover:bg-cream/20"><td className="px-6 py-4"><div className="flex items-center gap-3"><img src={course.imagen_url} alt="" className="h-12 w-16 rounded-lg object-cover" /><div><p className="font-semibold text-ink">{course.titulo}</p><p className="mt-1 text-[10px] text-muted">{course.duracion} · {course.nivel}</p></div></div></td><td className="px-4 py-4 text-muted">{formatDate(course.fecha_inicio, { day: 'numeric', month: 'short', year: 'numeric' })}</td><td className="px-4 py-4 font-medium text-ink">{formatCurrency(course.precio)}</td><td className="px-4 py-4"><span className={course.cupos_disponibles <= 5 ? 'font-semibold text-danger' : 'text-muted'}>{course.cupos_disponibles}</span></td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-[8px] font-semibold uppercase tracking-wider ${course.activo ? 'bg-success/10 text-success' : 'bg-ink/5 text-muted'}`}>{course.activo ? 'Publicado' : 'Borrador'}</span></td><td className="px-6 py-4"><div className="flex justify-end gap-1"><button type="button" onClick={() => openEdit(course)} aria-label={`Editar ${course.titulo}`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-gold-dark"><Pencil size={14} /></button><button type="button" onClick={() => setDeleting(course)} aria-label={`Eliminar ${course.titulo}`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-danger/10 hover:text-danger"><Trash2 size={14} /></button></div></td></tr>)}</tbody></table></div>
        )}
      </div>
      <CourseFormModal open={formOpen} course={editing} onClose={() => setFormOpen(false)} onSaved={reload} />
      <ConfirmDialog open={!!deleting} title="¿Eliminar este curso?" description={`“${deleting?.titulo ?? ''}” se eliminará de la academia. Esta acción no se puede deshacer.`} confirmLabel="Eliminar curso" loading={deleteLoading} onConfirm={() => void onDelete()} onClose={() => setDeleting(null)} />
    </div>
  );
}
