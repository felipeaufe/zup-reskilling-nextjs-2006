import { ItemCard } from '@/components/home/item-card';
import styles from './item-list.module.css';
import type { Coffee } from '@/database/coffee';

interface ItemListProps extends React.HTMLAttributes<HTMLUListElement> {
  coffees: Coffee[];
}

export const ItemList = ({ coffees }: ItemListProps) => {
  return (
    <ul className={styles.list}>
      {coffees.map((coffee) => (
        <ItemCard
          id={coffee.id}
          key={coffee.id}
          name={coffee.nome}
          category={coffee.categoria}
          image={coffee.linkImagem}
          type={coffee.tipo}
          price={coffee.preco}
        />
      ))}
    </ul>
  );
};
