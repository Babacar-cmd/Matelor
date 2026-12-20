export type OlfactoryFamily = "Tous" | "Ambré" | "Floral" | "Boisé" | "Frais";

export type Product = {
  id: string;
  name: string;
  category: string;
  family: Exclude<OlfactoryFamily, "Tous">;
  families: Exclude<OlfactoryFamily, "Tous">[];
  concentration: string;
  volume: string;
  notes: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  story: string;
  price: string;
  priceValue: number;
  image: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
