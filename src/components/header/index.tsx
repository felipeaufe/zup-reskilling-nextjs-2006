import styles from './header.module.css';

import { CoffeeIcon } from '@/app/(private)/(home)/coffee-icon';
import { User } from 'lucide-react';
import { getSession } from '@/core/auth/lib/session';
import Link from 'next/link';

export const Header = async () => {
  const user = await getSession();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href="/">
          <h1>
            <CoffeeIcon /> Coffee Shop
          </h1>
        </Link>

        <div className={styles.right}>
          <span className={styles.welcomeMessage}>Bem-vindo, {user?.name}</span>

          <Link className={styles.button} href="/profile">
            <User />
          </Link>
        </div>
      </div>
    </header>
  );
};
