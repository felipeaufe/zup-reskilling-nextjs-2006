'use client';

import { useEffect, useState } from 'react';
import { getClientSession } from '..';
import type { SessionUser } from '../lib/session-user.type';

type UseSessionReturn = {
  user: SessionUser | null;
  loading: boolean;
  error: string | null;
};

export function useSession(): UseSessionReturn {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSession() {
      try {
        const user = await getClientSession();

        setUser(user);
      } catch (error) {
        console.error(error);
        setError('Não foi possível carregar a sessão');
      } finally {
        setLoading(false);
      }
    }

    fetchSession();
  }, []);

  return { user, loading, error };
}
