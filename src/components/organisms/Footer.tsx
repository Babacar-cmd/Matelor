"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { BrandLogo } from "../atoms/BrandLogo";
import styles from "@/app/page.module.css";

export function Footer() {
  const { totalItems, openCart } = useCart();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrandBlock}>
          <Link href="/" className={styles.footerBrand} aria-label="Matelor accueil">
            <BrandLogo size="sm" />
          </Link>
          <p className={styles.footerOrigin}>Haute Parfumerie · Dakar &amp; Paris</p>
        </div>

        <nav className={styles.footerNav} aria-label="Navigation pied de page">
          <a href="#catalog-title">Collection</a>
          <a href="#la-maison">La Maison</a>
          <a href="#savoir-faire">Savoir-faire</a>
          <button type="button" className={styles.footerLinkBtn} onClick={openCart}>
            Panier ({totalItems})
          </button>
        </nav>
      </div>

      <div className={styles.footerBottom}>
        <p>© 2026 Matelor. Tous droits réservés.</p>
        <p>Tarifs indiqués en franc CFA (FCFA)</p>
      </div>
    </footer>
  );
}
