import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '@/lib/utils';

export function useAsyncData<T>(loader: () => Promise<T>, initialValue: T) {
  const [data, setData] = useState<T>(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    loader()
      .then((result) => { if (active) setData(result); })
      .catch((err: unknown) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [loader, reloadKey]);

  useEffect(() => {
    const onChange = () => reload();
    window.addEventListener('maison-data-change', onChange);
    return () => window.removeEventListener('maison-data-change', onChange);
  }, [reload]);

  return { data, loading, error, reload, setData };
}
