"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Icon } from "../atoms/Icon";
import { ActionButton } from "../atoms/ActionButton";
import { BrandLogo } from "../atoms/BrandLogo";
import styles from "./organisms.module.css";

export function Header() {
  const { totalItems, isOpen, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.headerWrap}>
      <header className={styles.header}>
        <button
          className={styles.menu}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>

        <Link className={styles.brand} href="/" aria-label="Matelor accueil">
          <BrandLogo />
        </Link>

        <nav className={styles.nav} aria-label="Navigation principale">
          <a href="#catalog-title">Collection</a>
          <a href="#la-maison">La Maison</a>
          <a href="#savoir-faire">Savoir-faire</a>
        </nav>

        <div className={styles.actions}>
          <ActionButton
            label="Panier"
            count={totalItems}
            onClick={() => {
              setMenuOpen(false);
              openCart();
            }}
            ariaExpanded={isOpen}
            ariaControls="cart-drawer"
          />
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Navigation mobile"
        >
          <a href="#catalog-title" onClick={() => setMenuOpen(false)}>
            Collection
          </a>
          <a href="#la-maison" onClick={() => setMenuOpen(false)}>
            La Maison
          </a>
          <a href="#savoir-faire" onClick={() => setMenuOpen(false)}>
            Savoir-faire
          </a>
          <button
            type="button"
            className={styles.mobileNavBtn}
            onClick={() => {
              setMenuOpen(false);
              openCart();
            }}
          >
            Panier ({totalItems})
          </button>
        </nav>
      )}
    </div>
  );
}
