import { useEffect, useState } from 'react';

interface UserData {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  [key: string]: unknown;
}

interface UseUserDataReturn {
  data: UserData | null;
  loading: boolean;
  error: string | null;
}

export const useUserData = (userId: string): UseUserDataReturn => {
  const [data, setData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchData = async (id: string): Promise<void> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/users/${id}`, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Failed to fetch user`);
        }

        const userData = await response.json();
        setData(userData);
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData(userId);

    return () => {
      abortController.abort();
    };
  }, [userId]);

  return { data, loading, error };
};
