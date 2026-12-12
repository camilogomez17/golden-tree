import ResponsiveNav from "./ResponsiveNav";
import Link from "next/link";
import { navigation } from "../data/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="shell masthead">
        <Link className="wordmark" href="/">Golden Tree</Link>
        <Link className="header-action" href="/#compramos">Qué compramos <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="nav-bar"><div className="shell"><ResponsiveNav links={navigation} label="Navegación principal" menuLabel="Menú"/></div></div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link className="wordmark" href="/">Golden Tree</Link>
        <Link href="/galeria">Galería de fotos</Link>
      </div>
    </footer>
  );
}
