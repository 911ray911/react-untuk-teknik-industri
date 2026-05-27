import { useState, useEffect, useCallback }
  from 'react';

function useAPI(url, interval = 30000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(
        `HTTP ${res.status}`);
      const result = await res.json();
      setData(result); setError(null);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }, [url]);

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, interval);
    return () => clearInterval(id);
  }, [fetchData, interval]);

  return { data, loading, error,
           refetch: fetchData };
}
