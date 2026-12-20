import styles from "./atoms.module.css";
import { Icon } from "./Icon";

type ActionButtonProps = {
  label: string;
  count?: number;
  onClick?: () => void;
  ariaExpanded?: boolean;
  ariaControls?: string;
};

export function ActionButton({
  label,
  count = 0,
  onClick,
  ariaExpanded,
  ariaControls,
}: ActionButtonProps) {
  const ariaLabel =
    count > 0 ? `${label} (${count} flacon${count > 1 ? "s" : ""})` : label;

  return (
    <button
      className={styles.action}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
    >
      <Icon name="bag" size={16} />
      <span className={styles.label}>{label}</span>
      {count > 0 && (
        <span className={styles.count} aria-hidden="true">
          {count}
        </span>
      )}
    </button>
  );
}
