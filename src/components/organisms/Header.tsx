import styles from "./organisms.module.css";
import { Icon } from "../atoms/Icon";
import { ActionButton } from "../atoms/ActionButton";

export function Header() {
  return (
    <header className={styles.header}>
      <button className={styles.menu} type="button" aria-label="Ouvrir le menu">
        <Icon name="menu" size={22} />
      </button>
      <a className={styles.brand} href="/" aria-label="Matelor accueil">
        MATELOR
      </a>
      <nav className={styles.nav} aria-label="Navigation principale">
        <a href="#catalog-title">Collection</a>
        <a href="#catalog-title">À propos</a>
      </nav>
      <div className={styles.actions}>
        <ActionButton label="Panier" />
      </div>
    </header>
  );
}
