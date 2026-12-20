"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { Product } from "@/types/product";
import { useCart } from "../context/CartContext";
import { Icon } from "../atoms/Icon";
import styles from "./organisms.module.css";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem, openCart } = useCart();

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  function handleAddAndOpen() {
    if (!product) return;
    addItem(product);
    onClose();
    openCart();
  }

  return (
    <div className={styles.modalRoot}>
      <button
        type="button"
        className={styles.backdrop}
        onClick={onClose}
        aria-label="Fermer la fiche parfum"
      />
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Fermer"
        >
          <Icon name="close" size={18} />
        </button>

        <div className={styles.modalMedia}>
          <Image
            src={product.image}
            alt={`Flacon ${product.name} — ${product.concentration} Matelor`}
            fill
            sizes="(max-width: 760px) 100vw, 480px"
            className={styles.modalImage}
          />
        </div>

        <div className={styles.modalBody}>
          <p className={styles.modalKicker}>
            {product.category} · {product.concentration} · {product.volume}
          </p>
          <h2 id="product-modal-title" className={styles.modalTitle}>
            {product.name}
          </h2>
          <p className={styles.modalPrice}>{product.price}</p>
          <p className={styles.modalStory}>{product.story}</p>

          <dl className={styles.pyramid}>
            <div className={styles.pyramidRow}>
              <dt>Notes de tête</dt>
              <dd>{product.topNotes}</dd>
            </div>
            <div className={styles.pyramidRow}>
              <dt>Notes de cœur</dt>
              <dd>{product.heartNotes}</dd>
            </div>
            <div className={styles.pyramidRow}>
              <dt>Notes de fond</dt>
              <dd>{product.baseNotes}</dd>
            </div>
          </dl>

          <button
            type="button"
            className={styles.primaryBtn}
            onClick={handleAddAndOpen}
          >
            Ajouter au panier · {product.price}
          </button>
          <p className={styles.modalNote}>
            Livraison offerte · 2 échantillons offerts avec chaque commande
          </p>
        </div>
      </div>
    </div>
  );
}
