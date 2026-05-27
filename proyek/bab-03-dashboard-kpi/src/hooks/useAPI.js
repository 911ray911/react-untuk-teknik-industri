import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook untuk fetching data API dengan polling otomatis.
 * @param {string} url - Endpoint API
 * @param {number} interval - Interval polling dalam milidetik (default 30000)
 * @returns {{ data: any, loading: boolean, error: string|null, refetch: Function }}
 */
export default function useAPI(url, interval = 30000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}: Gagal memuat data`);
      const json = await res.json();
      if (mountedRef.current) {
        setData(json);
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [url]);

  useEffect(() => {
    mountedRef.current = true;
    setLoading(true);
    fetchData();

    const timer = setInterval(fetchData, interval);
    return () => {
      mountedRef.current = false;
      clearInterval(timer);
    };
  }, [fetchData, interval]);

  return { data, loading, error, refetch: fetchData };
}
