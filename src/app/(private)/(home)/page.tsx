import styles from './home.module.css';

import { getAllCoffees } from '@/database/coffee';
import { ItemList } from '@/components/home/item-list';

export default async function Dashboard() {
  const coffees = getAllCoffees();

  return (
    <main className="container">
      <div className={styles.title}>
        <h2>Cafés - Nossos menu principal</h2>
        <p>Escolha seu favorito e aproveite o melhor café da cidade.</p>
      </div>

      <ItemList coffees={coffees} />
    </main>
  );
}
