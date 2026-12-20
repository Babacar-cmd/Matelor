import styles from "./organisms.module.css";
import { ProductCard, type Product } from "../molecules/ProductCard";

const products: Product[] = [
  {
    name: "Fauteuil Nami",
    category: "Assise",
    price: "890 €",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Lampe Sora",
    category: "Éclairage",
    price: "320 €",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Table basse Aki",
    category: "Mobilier",
    price: "540 €",
    image: "https://images.unsplash.com/photo-1532372320978-0c0c8e1c5b0d?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Vase Hano",
    category: "Décoration",
    price: "180 €",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=88",
  },
];

export function ProductGrid() {
  return (
    <div className={styles.grid} role="list" aria-label="Produits Matelor">
      {products.map((product) => (
        <div role="listitem" key={product.name}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
