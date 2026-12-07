import type { Metadata } from "next";
import { DotGothic16, Pixelify_Sans, Press_Start_2P } from "next/font/google";
import { Header } from "@/components/layout/header";
import "./globals.css";

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

// Pixel con glifos japoneses (nombres de cartas en japonés)
const dotGothic = DotGothic16({
  variable: "--font-dotgothic",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "TCG Card Collection",
  description: "Explora cartas de Pokémon TCG, gestiona tu wishlist y organízalas en folders.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${pixelify.variable} ${pressStart.variable} ${dotGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        {children}
      </body>
    </html>
  );
}
