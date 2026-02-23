'use client';

import styles from './form.module.css';

import { Button, Input } from '@/components';
import { useSession } from '@/core/auth/hook/use-session';
import type { SessionUser } from '@/core/auth/lib/session-user.type';
import { User, Lock } from 'lucide-react';
import { redirect } from 'next/navigation';

type UpdateUser = Omit<SessionUser, 'id'> & {
  newPassword?: string;
  confirmNewPassword?: string;
};

export const ProfileForm = () => {
  const { user } = useSession();

  const handleOnSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData) as UpdateUser;

    if (checkPasswordMismatch(formData)) {
      return;
    }

    if (formData.get('newPassword')) {
      data.password = formData.get('newPassword') as string;
    }

    delete data.newPassword;
    delete data.confirmNewPassword;

    fetch(`/api/profile/update/${user!.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }).then((response) => {
      if (response.ok) {
        alert('Perfil atualizado com sucesso!');
      } else {
        alert('Erro ao atualizar perfil. Tente novamente.');
      }
    });
  };

  const handleOnLogout = () => {
    fetch('/api/auth/logout', {
      method: 'POST',
    }).then(() => {
      redirect('/login');
    });
  };

  const checkPasswordMismatch = (formData: FormData) => {
    const newPassword = formData.get('newPassword');
    const confirmNewPassword = formData.get('confirmNewPassword');
    if (newPassword && newPassword !== confirmNewPassword) {
      alert('A nova senha e a confirmação não coincidem.');
      return true;
    }
    return false;
  };

  return (
    <form className={styles.form} onSubmit={handleOnSubmit}>
      <section className={styles.card}>
        <h2>
          <User />
          <span>Informações Pessoais</span>
        </h2>

        <div>
          <Input
            label="Nome:"
            name="name"
            disabled={!user?.name}
            defaultValue={user?.name}
          />
          <Input
            label="Email:"
            name="email"
            disabled={!user?.email}
            defaultValue={user?.email}
          />
          <div className={styles.twoColumns}>
            <Input
              label="Telefone:"
              name="phone"
              disabled={!user?.phone}
              defaultValue={user?.phone}
            />
            <Input
              label="Data de nascimento:"
              name="birthDate"
              disabled={!user?.birthDate}
              defaultValue={user?.birthDate}
            />
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <h2>
          <Lock />
          <span>Alterar Senha</span>
        </h2>

        <Input
          label="Senha atual:"
          name="currentPassword"
          type="password"
          disabled={!user?.password}
          defaultValue={user?.password}
        />
        <Input label="Nova senha:" name="newPassword" type="password" />
        <Input
          label="Confirmar nova senha:"
          name="confirmNewPassword"
          type="password"
        />
      </section>

      <section className={styles.footer}>
        <Button
          disabled={!user?.id}
          variant="secondary"
          onClick={handleOnLogout}
          type="button"
        >
          Fazer logout
        </Button>
        <Button disabled={!user?.id} type="submit">
          Atualizar Perfil
        </Button>
      </section>
    </form>
  );
};
