'only client';

import { redirect } from 'next/navigation';
import type { SessionUser } from './lib/session-user';

export const authLogin = async () => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'teste@zup.com', password: '123456' }),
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

export const getSession = async () => {
  const res = await fetch('/api/auth/session');

  if (!res.ok) {
    throw new Error('Erro ao buscar sessão');
  }

  const data = await res.json();

  return data.user as SessionUser;
};
