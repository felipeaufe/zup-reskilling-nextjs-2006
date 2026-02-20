'use client';

import { authLogin } from '@/core/auth';
import { redirect } from 'next/navigation';

export default function Login() {
  const handleOnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    authLogin()
      .then(() => {
        redirect('/');
      })
      .catch((err) => {
        console.error('Login failed:', err);
      });
  };

  return (
    <div>
      <p>Login Page</p>

      <button onClick={(event) => handleOnClick(event)}>Logar</button>
    </div>
  );
}
