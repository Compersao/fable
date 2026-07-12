import Link from "next/link";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <div className="page">
      <StarField />
      <SiteHeader />
      <main className="confirm">
        <div className="container">
          <span className="kicker">404</span>
          <h1 className="display">Esta região do céu está vazia.</h1>
          <p className="muted">A página que você procura não existe ou mudou de órbita.</p>
          <div className="confirm-actions">
            <Link className="btn btn-ghost" href="/">
              Voltar ao início
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
