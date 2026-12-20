"use client";

import Image from "next/image";
import { formatPrice } from "@/data/products";
import type { CartItem } from "@/types/product";
import { Icon } from "../atoms/Icon";
import styles from "./molecules.module.css";

type CartItemRowProps = {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;

  return (
    <div className={styles.cartRow}>
      <div className={styles.cartThumb}>
        <Image
          src={product.image}
          alt={`Flacon ${product.name}`}
          fill
          sizes="76px"
          className={styles.cartThumbImage}
        />
      </div>

      <div className={styles.cartDetails}>
        <div className={styles.cartTop}>
          <div className={styles.cartTitleGroup}>
            <h3 className={styles.cartName}>{product.name}</h3>
            <p className={styles.cartMeta}>
              {product.concentration} · {product.volume}
            </p>
          </div>
          <button
            type="button"
            className={styles.removeBtn}
            onClick={onRemove}
            aria-label={`Retirer ${product.name} du panier`}
          >
            <Icon name="trash" size={16} />
          </button>
        </div>

        <div className={styles.cartBottom}>
          <div className={styles.stepper} role="group" aria-label={`Quantité pour ${product.name}`}>
            <button
              type="button"
              className={styles.stepperBtn}
              onClick={onDecrement}
              aria-label={`Diminuer la quantité de ${product.name}`}
            >
              <Icon name="minus" size={14} />
            </button>
            <span className={styles.stepperValue} aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className={styles.stepperBtn}
              onClick={onIncrement}
              aria-label={`Augmenter la quantité de ${product.name}`}
            >
              <Icon name="plus" size={14} />
            </button>
          </div>
          <p className={styles.cartLineTotal}>
            {formatPrice(product.priceValue * quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
