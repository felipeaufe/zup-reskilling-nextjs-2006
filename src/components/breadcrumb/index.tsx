import Link from 'next/link';
import styles from './breadcrumb.module.css';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    label: string;
    href?: string;
  }[];
}

export default function Breadcrumb({ items, ...rest }: BreadcrumbProps) {
  return (
    <nav className={styles.breadcrumb} aria-label="Breadcrumb" {...rest}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={index} className={styles.item}>
            {item.href && !isLast ? (
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? styles.current : styles.link}>
                {item.label}
              </span>
            )}

            {!isLast && (
              <span className={styles.sep}>
                <ChevronRight absoluteStrokeWidth size={20} />
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
