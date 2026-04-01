import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Néo Débarras | Débarras & Déménagement Éco-responsable",
  description:
    "Néo Débarras, entreprise familiale et éco-responsable spécialisée dans le débarras, le déménagement et l'accompagnement succession. Devis gratuit.",
  keywords:
    "débarras, déménagement, vide maison, succession, syndrome de diogène, éco-responsable, encombrants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
