import {siteMetadata} from "./data/seo";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import "./globals.css";
import "./site-chrome.css";
import "./responsive.css";

export const metadata: Metadata = {
 ...siteMetadata,
  title: { default: "Golden Tree | Compra de oro, plata y diamantes", template: "%s | Golden Tree" },
  description: "Compramos oro, plata, monedas y diamantes. Coordinamos reparaciones de joyas y realizamos pedidos especiales.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body id="top">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
