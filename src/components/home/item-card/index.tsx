import Link from 'next/link';
import styles from './item-card.module.css';

interface ItemCardProps extends React.HTMLAttributes<HTMLDivElement> {
  slug: string;
  name: string;
  category: string;
  image: string;
  type: string;
  price: number;
}

export const ItemCard = ({
  slug,
  name,
  category,
  image,
  type,
  price,
}: ItemCardProps) => {
  return (
    <li className={styles.card}>
      <Link href={`/product/${slug}`} passHref>
        <img className={styles.image} src={image} alt={name} />

        <div className={styles.content}>
          <p className={styles.title}>{name}</p>
          <p>{category}</p>

          <div className={styles.footer}>
            <p>{type}</p>

            <p className={styles.price}>
              R${' '}
              {price.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>
      </Link>
    </li>
  );
};
