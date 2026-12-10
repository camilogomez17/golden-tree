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
      <nav className="nav-bar" aria-label="Navegación principal">
        <ul className="shell nav-list">
          {navigation.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
        </ul>
      </nav>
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
