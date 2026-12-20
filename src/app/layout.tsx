import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matelor — Collection",
  description: "Découvrez la collection Matelor.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
