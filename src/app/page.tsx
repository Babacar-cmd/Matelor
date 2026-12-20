import { Header } from "@/components/organisms/Header";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Header />
      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={styles.headingRow}>
          <div>
            <p className={styles.eyebrow}>Collection 2026</p>
            <h1 className={styles.title} id="catalog-title">Nos produits</h1>
          </div>
          <p className={styles.counter}>04 pièces</p>
        </div>
        <ProductGrid />
      </section>
    </main>
  );
}
