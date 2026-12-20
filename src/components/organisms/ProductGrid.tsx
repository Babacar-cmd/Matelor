"use client";

import { useState } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { ProductCard } from "../molecules/ProductCard";
import { ProductModal } from "./ProductModal";
import styles from "./organisms.module.css";

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <div
        id="catalog-grid"
        className={styles.grid}
        role="list"
        aria-label="Parfums Matelor"
      >
        {products.map((product) => (
          <div role="listitem" key={product.id}>
            <ProductCard product={product} onSelect={setSelectedProduct} />
          </div>
        ))}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
