'use client';

import { Button } from '@/components';
import { authLogout } from '@/core/auth';
import { useSession } from '@/core/auth/hook/use-session';

export default function Dashboard() {
  const { user } = useSession();

  return (
    <div>
      <p>Bem vindo {user?.name}</p>

      <Button variant="secondary" onClick={() => authLogout()}>
        Logout
      </Button>
    </div>
  );
}
