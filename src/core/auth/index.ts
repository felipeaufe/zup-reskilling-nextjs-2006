'only client';

import { redirect } from 'next/navigation';
import type { SessionUser } from './lib/session-user';

export const authLogin = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  console.log('Login response:', response);

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  setTimeout(() => {
    redirect('/');
  });
};

export const authLogout = async () => {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  setTimeout(() => {
    redirect('/login');
  });
};

export const getClientSession = async () => {
  const res = await fetch('/api/auth/session');

  if (!res.ok) {
    throw new Error('Erro ao buscar sessão');
  }

  const data = await res.json();

  return data.user as SessionUser;
};
