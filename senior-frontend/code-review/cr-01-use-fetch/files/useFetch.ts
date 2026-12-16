import { useEffect, useState } from 'react';

export function useFetch(url: string, options: RequestInit = {}) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(url, options)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((e) => {
        setError(e);
      });
  }, [url, options]);

  return { data, loading, error };
}
