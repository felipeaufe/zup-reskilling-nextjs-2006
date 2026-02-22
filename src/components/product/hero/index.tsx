import type { Coffee } from '@/database/coffee';
import styles from './hero.module.css';

interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  item: Coffee;
}

export const Hero = ({ item }: HeroProps) => {
  return (
    <section className={styles.hero}>
      <img
        className={styles.image}
        src={item.linkImagem}
        alt={`Product ${item.nome}`}
      />

      <div className={styles.contentInfo}>
        <h1 className={styles.name}>{item.nome}</h1>

        <div className={styles.category}>
          <span>{item.categoria}</span>
        </div>

        <p className={styles.description}>{item?.descricao}</p>

        <p className={styles.origin}>
          <b>Origem do grão:</b> {item.origemGrao}
        </p>

        <p className={styles.volume}>
          <b>Volume: </b> {item.volumeMl}ml
        </p>

        <p className={styles.price}>
          {item.preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>
      </div>
    </section>
  );
};
