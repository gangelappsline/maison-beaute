import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, LoaderCircle, Save, X } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { saveCourse, saveService, uploadImage } from '@/lib/data';
import type { Course, Service } from '@/lib/types';
import { courseSchema, serviceSchema, type CourseFormValues, type ServiceFormValues } from '@/schemas/catalog';
import { getErrorMessage } from '@/lib/utils';

function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/55 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} role="dialog" aria-modal="true" aria-labelledby="catalog-modal-title" className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-ivory shadow-soft">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/[0.08] bg-ivory/95 px-5 py-4 backdrop-blur sm:px-7"><h2 id="catalog-modal-title" className="font-display text-2xl text-ink">{title}</h2><button type="button" onClick={onClose} aria-label="Cerrar" className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-ink/5"><X size={18} /></button></div>
            <div className="p-5 sm:p-7">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ImageUploadField({ value, onChange, folder }: { value: string; onChange: (value: string) => void; folder: 'services' | 'courses' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try { onChange(await uploadImage(file, folder)); } catch (err) { setError(getErrorMessage(err)); } finally { setUploading(false); }
  };

  return (
    <Field label="Imagen" error={error ?? undefined} hint="Sube una imagen o pega una URL pública." required>
      <div className="space-y-3">
        {value && <div className="relative overflow-hidden rounded-xl border border-ink/10 bg-cream"><img src={value} alt="Vista previa" className="h-40 w-full object-cover" /></div>}
        <div className="flex gap-2">
          <Input value={value} onChange={(event) => onChange(event.target.value)} placeholder="https://…" error={!!error} />
          <label className="flex h-[46px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-ink/15 bg-white px-4 text-[10px] font-semibold uppercase tracking-wider text-graphite transition hover:border-gold hover:text-gold-dark">
            {uploading ? <LoaderCircle size={15} className="animate-spin" /> : <ImagePlus size={15} />} {uploading ? 'Subiendo' : 'Subir'}
            <input type="file" accept="image/*" className="hidden" onChange={(event) => void handleFile(event)} disabled={uploading} />
          </label>
        </div>
      </div>
    </Field>
  );
}

export function ServiceFormModal({ open, service, onClose, onSaved }: { open: boolean; service: Service | null; onClose: () => void; onSaved: () => void }) {
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<ServiceFormValues>({ resolver: zodResolver(serviceSchema), defaultValues: { nombre: '', descripcion: '', precio: 0, duracion: 60, categoria: 'Cabello', imagen_url: '', activo: true, destacado: false } });
  const image = watch('imagen_url');

  useEffect(() => {
    if (!open) return;
    setError(null);
    reset(service ? { ...service } : { nombre: '', descripcion: '', precio: 0, duracion: 60, categoria: 'Cabello', imagen_url: '', activo: true, destacado: false });
  }, [open, service, reset]);

  const onSubmit = async (values: ServiceFormValues) => {
    setError(null);
    try {
      await saveService({ ...values, id: service?.id ?? `new-${crypto.randomUUID()}` });
      onSaved();
      onClose();
    } catch (err) { setError(getErrorMessage(err)); }
  };

  return (
    <Modal open={open} title={service ? 'Editar servicio' : 'Nuevo servicio'} onClose={onClose}>
      {error && <div className="mb-5"><Alert>{error}</Alert></div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nombre" error={errors.nombre?.message} required className="sm:col-span-2"><Input error={!!errors.nombre} {...register('nombre')} /></Field>
          <Field label="Descripción" error={errors.descripcion?.message} required className="sm:col-span-2"><Textarea error={!!errors.descripcion} {...register('descripcion')} /></Field>
          <Field label="Precio (MXN)" error={errors.precio?.message} required><Input type="number" min="0" step="1" error={!!errors.precio} {...register('precio', { valueAsNumber: true })} /></Field>
          <Field label="Duración (minutos)" error={errors.duracion?.message} required><Input type="number" min="15" step="15" error={!!errors.duracion} {...register('duracion', { valueAsNumber: true })} /></Field>
          <Field label="Categoría" error={errors.categoria?.message} required><Select error={!!errors.categoria} {...register('categoria')}><option>Cabello</option><option>Uñas</option><option>Maquillaje</option><option>Faciales</option></Select></Field>
          <div className="flex items-end gap-5 pb-2"><label className="flex items-center gap-2 text-xs text-graphite"><input type="checkbox" {...register('activo')} className="h-4 w-4 accent-[#B08D57]" /> Activo</label><label className="flex items-center gap-2 text-xs text-graphite"><input type="checkbox" {...register('destacado')} className="h-4 w-4 accent-[#B08D57]" /> Destacado</label></div>
        </div>
        <ImageUploadField value={image} onChange={(value) => setValue('imagen_url', value, { shouldValidate: true })} folder="services" />
        <div className="flex justify-end gap-3 border-t border-ink/[0.08] pt-5"><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" loading={isSubmitting}><Save size={15} /> Guardar servicio</Button></div>
      </form>
    </Modal>
  );
}

export function CourseFormModal({ open, course, onClose, onSaved }: { open: boolean; course: Course | null; onClose: () => void; onSaved: () => void }) {
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<CourseFormValues>({ resolver: zodResolver(courseSchema), defaultValues: { titulo: '', descripcion: '', precio: 0, fecha_inicio: '', cupos_disponibles: 10, duracion: '', nivel: 'Todos los niveles', imagen_url: '', temario: '', activo: true } });
  const image = watch('imagen_url');

  useEffect(() => {
    if (!open) return;
    setError(null);
    reset(course ? { ...course, temario: course.temario.join('\n') } : { titulo: '', descripcion: '', precio: 0, fecha_inicio: '', cupos_disponibles: 10, duracion: '', nivel: 'Todos los niveles', imagen_url: '', temario: '', activo: true });
  }, [open, course, reset]);

  const onSubmit = async (values: CourseFormValues) => {
    setError(null);
    try {
      await saveCourse({ ...values, id: course?.id ?? `new-${crypto.randomUUID()}`, temario: values.temario.split('\n').map((item) => item.trim()).filter(Boolean) });
      onSaved();
      onClose();
    } catch (err) { setError(getErrorMessage(err)); }
  };

  return (
    <Modal open={open} title={course ? 'Editar curso' : 'Nuevo curso'} onClose={onClose}>
      {error && <div className="mb-5"><Alert>{error}</Alert></div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Título" error={errors.titulo?.message} required className="sm:col-span-2"><Input error={!!errors.titulo} {...register('titulo')} /></Field>
          <Field label="Descripción" error={errors.descripcion?.message} required className="sm:col-span-2"><Textarea error={!!errors.descripcion} {...register('descripcion')} /></Field>
          <Field label="Precio (MXN)" error={errors.precio?.message} required><Input type="number" min="0" error={!!errors.precio} {...register('precio', { valueAsNumber: true })} /></Field>
          <Field label="Fecha de inicio" error={errors.fecha_inicio?.message} required><Input type="date" error={!!errors.fecha_inicio} {...register('fecha_inicio')} /></Field>
          <Field label="Cupos disponibles" error={errors.cupos_disponibles?.message} required><Input type="number" min="0" error={!!errors.cupos_disponibles} {...register('cupos_disponibles')} /></Field>
          <Field label="Duración" error={errors.duracion?.message} required><Input placeholder="Ej. 8 semanas · 24 h" error={!!errors.duracion} {...register('duracion')} /></Field>
          <Field label="Nivel" error={errors.nivel?.message} required><Select error={!!errors.nivel} {...register('nivel')}><option>Principiante</option><option>Intermedio</option><option>Avanzado</option><option>Todos los niveles</option></Select></Field>
          <label className="flex items-center gap-2 pb-2 text-xs text-graphite"><input type="checkbox" {...register('activo')} className="h-4 w-4 accent-[#B08D57]" /> Curso activo</label>
          <Field label="Temario" error={errors.temario?.message} hint="Escribe un tema por línea." required className="sm:col-span-2"><Textarea className="min-h-36" error={!!errors.temario} {...register('temario')} /></Field>
        </div>
        <ImageUploadField value={image} onChange={(value) => setValue('imagen_url', value, { shouldValidate: true })} folder="courses" />
        <div className="flex justify-end gap-3 border-t border-ink/[0.08] pt-5"><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" loading={isSubmitting}><Save size={15} /> Guardar curso</Button></div>
      </form>
    </Modal>
  );
}
