import styles from './label.module.css';

export const Label = ({
  className = '',
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) => {
  return <label className={`${styles.label} ${className}`} {...props} />;
};
