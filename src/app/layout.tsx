import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sama Anime — Ton prochain anime commence ici",
  description:
    "Découvre les anime du moment, trouve ta prochaine obsession et garde tes favoris à portée de main.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090b12",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
