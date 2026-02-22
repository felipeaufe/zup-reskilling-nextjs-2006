import styles from './input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input = ({ className = '', label, ...props }: InputProps) => {
  const InputElement = (
    <input className={`${styles.input} ${className}`} {...props} />
  );
  if (label) {
    return (
      <div className={styles.inputContainer}>
        <label className={styles.label}>{label}</label>
        {InputElement}
      </div>
    );
  }

  return InputElement;
};
