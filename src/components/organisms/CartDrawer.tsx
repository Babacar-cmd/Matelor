"use client";

import { useCallback, useEffect, useState } from "react";
import { formatPrice } from "@/data/products";
import { useCart } from "../context/CartContext";
import { Icon } from "../atoms/Icon";
import { CartItemRow } from "../molecules/CartItemRow";
import styles from "./organisms.module.css";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [orderRef, setOrderRef] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    setOrderRef(null);
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  function handleCheckout() {
    const suffix = String(Date.now()).slice(-5);
    setOrderRef(`MTL-${suffix}`);
    clearCart();
  }

  if (!isOpen) return null;

  return (
    <div className={styles.drawerRoot}>
      <button
        type="button"
        className={styles.backdrop}
        onClick={handleClose}
        aria-label="Fermer le panier"
      />
      <aside
        id="cart-drawer"
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className={styles.drawerHeader}>
          <div>
            <h2 id="cart-drawer-title" className={styles.drawerTitle}>
              Votre panier
            </h2>
            <p className={styles.drawerSubtitle}>
              {orderRef
                ? "Commande enregistrée"
                : `${totalItems} flacon${totalItems > 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleClose}
            aria-label="Fermer le panier"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className={styles.drawerBody}>
          {orderRef ? (
            <div className={styles.cartState}>
              <div className={styles.stateIconSuccess}>
                <Icon name="check" size={24} />
              </div>
              <h3 className={styles.stateTitle}>Merci pour votre commande</h3>
              <p className={styles.stateText}>
                Référence <strong>{orderRef}</strong>. Votre sélection Matelor sera préparée dans son coffret en lin avec deux échantillons offerts.
              </p>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={handleClose}
              >
                Continuer la visite
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className={styles.cartState}>
              <div className={styles.stateIcon}>
                <Icon name="bag" size={22} />
              </div>
              <h3 className={styles.stateTitle}>Votre panier est vide</h3>
              <p className={styles.stateText}>
                Explorez nos eaux et extraits de parfum pour composer votre sillage Matelor.
              </p>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={handleClose}
              >
                Découvrir la collection
              </button>
            </div>
          ) : (
            <div className={styles.cartList}>
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onIncrement={() => updateQuantity(item.product.id, 1)}
                  onDecrement={() => updateQuantity(item.product.id, -1)}
                  onRemove={() => removeItem(item.product.id)}
                />
              ))}
            </div>
          )}
        </div>

        {!orderRef && items.length > 0 && (
          <div className={styles.drawerFooter}>
            <div className={styles.summaryRow}>
              <span>Sous-total</span>
              <span className={styles.tabular}>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Livraison</span>
              <span className={styles.shippingFree}>Offerte</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Échantillons</span>
              <span>2 offerts</span>
            </div>
            <div className={styles.totalRow}>
              <span>Total</span>
              <span className={styles.tabular}>{formatPrice(subtotal)}</span>
            </div>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={handleCheckout}
            >
              Passer commande · {formatPrice(subtotal)}
            </button>
            <button
              type="button"
              className={styles.clearBtn}
              onClick={clearCart}
            >
              Vider le panier
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
