import Link from "next/link";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark">
      <span className="star" aria-hidden="true">
        ✦
      </span>
      Constelação
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <Wordmark />
        <nav className="site-nav" aria-label="Navegação principal">
          <Link href="/constelacao">A constelação</Link>
          <Link href="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-tagline">
          Constelação — uma prova de que sua comunidade existe perto de você.
        </p>
        <div className="footer-links">
          <a href="https://instagram.com/compersao_" rel="noopener noreferrer" target="_blank">
            Feito por @compersao_
          </a>
          <span>Em construção</span>
          <Link href="/privacidade">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
