import styles from './highlight.module.css';

interface HighlightProps extends React.HTMLAttributes<HTMLDivElement> {
  list: {
    label: string;
    value: string | number;
    icon: React.ReactNode;
  }[];
}

export const Highlight = ({ list }: HighlightProps) => {
  return (
    <section className={styles.section}>
      {list.map((item) => (
        <div className={styles.card} key={item.label}>
          <p className={styles.icon}>{item.icon}</p>
          <div>
            <p className={styles.label}>{item.label}</p>
            <p className={styles.value}>{item.value}</p>
          </div>
        </div>
      ))}
    </section>
  );
};
