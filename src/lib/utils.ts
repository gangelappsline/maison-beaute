export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return new Intl.DateTimeFormat('es-MX', options ?? {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} h ${remainder} min` : `${hours} h`;
}

export function getTodayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export function addDaysISO(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'Ocurrió un error inesperado. Inténtalo de nuevo.';
}

export function readCollection<T>(key: string, fallback: T[]): T[] {
  try {
    const stored = localStorage.getItem(`maison_${key}`);
    if (!stored) {
      localStorage.setItem(`maison_${key}`, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(stored) as T[];
  } catch {
    return fallback;
  }
}

export function writeCollection<T>(key: string, value: T[]) {
  localStorage.setItem(`maison_${key}`, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent('maison-data-change', { detail: key }));
}
