"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/types/product";
import { useCart } from "../context/CartContext";
import { Icon } from "../atoms/Icon";
import styles from "./molecules.module.css";

export type { Product };

type ProductCardProps = {
  product: Product;
  onSelect?: (product: Product) => void;
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleAdd(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    addItem(product);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className={styles.card}>
      <div className={styles.imageFrame}>
        <button
          type="button"
          className={styles.imageTrigger}
          onClick={() => onSelect?.(product)}
          aria-label={`Découvrir ${product.name}`}
        >
          <Image
            className={styles.image}
            src={product.image}
            alt={`Flacon ${product.name} — ${product.concentration} Matelor`}
            fill
            sizes="(max-width: 600px) 50vw, 580px"
          />
        </button>

        <button
          className={`${styles.quickAdd} ${added ? styles.quickAddAdded : ""}`}
          type="button"
          onClick={handleAdd}
          aria-label={
            added
              ? `${product.name} ajouté au panier`
              : `Ajouter ${product.name} au panier`
          }
        >
          <Icon name={added ? "check" : "plus"} size={17} />
          <span className={styles.quickAddText}>
            {added ? "Ajouté" : "Ajouter"}
          </span>
        </button>
      </div>

      <button
        type="button"
        className={styles.caption}
        onClick={() => onSelect?.(product)}
      >
        <div className={styles.info}>
          <p className={styles.kicker}>
            <span>{product.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{product.volume}</span>
          </p>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.meta}>{product.concentration}</p>
          <p className={styles.notes}>{product.notes}</p>
        </div>
        <p className={styles.price}>{product.price}</p>
      </button>
    </article>
  );
}
