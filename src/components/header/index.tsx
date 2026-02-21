import styles from './header.module.css';

import { CoffeeIcon } from '@/app/(private)/(home)/coffee-icon';
import { User } from 'lucide-react';
import { getSession } from '@/core/auth/lib/session';

export const Header = async () => {
  const user = await getSession();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <h1>
          <CoffeeIcon /> Coffee Shop
        </h1>

        <div className={styles.right}>
          <span className={styles.welcomeMessage}>Bem-vindo, {user?.name}</span>

          <button className={styles.button}>
            <User />
          </button>
        </div>
      </div>
    </header>
  );
};
