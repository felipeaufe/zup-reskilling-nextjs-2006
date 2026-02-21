import styles from './product.module.css';
import { getCoffeeById } from '@/database/coffee';
import { Thermometer, Zap } from 'lucide-react';

type Props = {
  readonly params: {
    readonly id: string;
  };
};

export default async function Product({ params }: Readonly<Props>) {
  const { id } = params;

  const item = getCoffeeById(id);
  const infoList = [
    {
      label: 'Temperatura',
      value: item?.tipo,
      icon: <Thermometer size={24} />,
    },
    {
      label: 'Intensidade',
      value: item?.intensidade,
      icon: <Zap size={24} />,
    },
  ];

  if (!item) {
    return <div>Product not found</div>;
  }

  return (
    <main className="container">
      <section className={styles.hero}>
        <img
          className={styles.image}
          src={item.linkImagem}
          alt={`Product ${id}`}
        />

        <div className={styles.info}>
          <p className={styles.name}>{item.nome}</p>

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
      <section>
        {infoList.map((info) => (
          <div key={info.label}>
            {info.icon}
            <div>
              <p>{info.label}</p>
              <p>{info.value}</p>
            </div>
          </div>
        ))}
      </section>
      s
    </main>
  );
}
