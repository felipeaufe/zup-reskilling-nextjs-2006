'use client';

import React, { useState } from 'react';
import styles from './Login.module.css';
import { authLogin } from '@/core/auth';
import { useRouter } from 'next/navigation';
import { Button, Input, Label } from '@/components';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('felipe.feitosa@zup.com');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await authLogin({ email, password });
      router.push('/');
    } catch (err) {
      console.error('Login failed:', err);
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Entrar</h1>

        <Label className={styles.label} htmlFor="email">
          Email
        </Label>
        <Input
          id="email"
          className={styles.input}
          type="email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
        />

        <Label className={styles.label} htmlFor="password">
          Senha
        </Label>
        <Input
          id="password"
          className={styles.input}
          type="password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
        />

        <Button className={styles.button} disabled={loading}>
          {loading ? 'Carregando...' : 'Entrar'}
        </Button>
      </form>
    </div>
  );
}
