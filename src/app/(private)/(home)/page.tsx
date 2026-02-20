'use client';

import { authLogout } from '@/core/auth';

export default function Dashboard() {
  return (
    <div>
      <p>Dashboard Page</p>

      <button onClick={() => authLogout()}>Logout</button>
    </div>
  );
}
