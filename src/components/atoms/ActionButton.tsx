import styles from "./atoms.module.css";
import { Icon } from "./Icon";

export function ActionButton({ label }: { label: string }) {
  return (
    <button className={styles.action} type="button" aria-label={label}>
      <Icon name="bag" size={18} />
      <span>{label}</span>
    </button>
  );
}
