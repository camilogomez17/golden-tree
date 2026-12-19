import SocialLinks from "./components/SocialLinks";
import {siteMetadata} from "./data/seo";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import "./globals.css";
import "./site-chrome.css";
import "./responsive.css";

export const metadata: Metadata = {
 ...siteMetadata,
  title: { default: "Golden Tree Jewelry | Compra de oro, plata y diamantes", template: "%s | Golden Tree Jewelry" },
  description: "Compramos oro, plata, monedas y diamantes. Coordinamos reparaciones de joyas y realizamos pedidos especiales.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body id="top">
        <SiteHeader />
        {children}
        <SocialLinks />
        <SiteFooter />
      </body>
    </html>
  );
}
