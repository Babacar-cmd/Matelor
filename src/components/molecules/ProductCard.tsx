import styles from "./molecules.module.css";
import { Icon } from "../atoms/Icon";

export type Product = { name: string; category: string; price: string; image: string };

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageFrame}>
        {/* A standard img keeps the catalog independent of remote image configuration. */}
        <img className={styles.image} src={product.image} alt={product.name} />
        <button className={styles.quickAdd} type="button" aria-label={`Ajouter ${product.name} au panier`}>
          <Icon name="arrow" size={18} />
        </button>
      </div>
      <div className={styles.caption}>
        <div>
          <p className={styles.category}>{product.category}</p>
          <h2 className={styles.name}>{product.name}</h2>
        </div>
        <p className={styles.price}>{product.price}</p>
      </div>
    </article>
  );
}
