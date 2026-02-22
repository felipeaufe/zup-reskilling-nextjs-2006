'use client';

import { ProfileForm } from '@/components/prfile/form';
import styles from './profile.module.css';
import Breadcrumb from '@/components/breadcrumb';

export default async function ProfilePage() {
  const breadCrumbItems = [{ label: 'Home', href: '/' }, { label: 'Perfil' }];

  return (
    <main className="container">
      <Breadcrumb items={breadCrumbItems} />

      <div className={styles.title}>
        <h1>Meu perfil</h1>
        <p>Gerencie suas informações pessoais</p>
      </div>

      <ProfileForm />
    </main>
  );
}
