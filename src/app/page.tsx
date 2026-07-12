import StarField from "@/components/StarField";
import SignupForm from "@/components/SignupForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export default function HomePage() {
  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-copy">
              <span className="kicker">Um projeto da Compersão · Fase zero</span>
              <h1 className="display">
                Quantas pessoas não&#8209;monogâmicas existem perto de você?
              </h1>
              <div className="hero-rule" aria-hidden="true" />
              <p className="hero-sub">
                <strong>Seja a primeira estrela a acender a Constelação na sua cidade.</strong>
              </p>
              <p className="hero-support">
                Uma lista de espera para pessoas não-monogâmicas encontrarem sinais de
                comunidade — sem pressa, sem exposição e sem precisar explicar o básico.
              </p>
            </div>

            <SignupForm />
          </div>
        </section>

        <section className="purpose" aria-labelledby="purpose-title">
          <div className="container">
            <div className="purpose-head">
              <span className="kicker" id="purpose-title">
                Para que existe a Constelação
              </span>
              <span className="rule" aria-hidden="true" />
            </div>
            <div className="purpose-grid">
              <article className="purpose-card">
                <span className="num">01</span>
                <h3>Descubra</h3>
                <p>
                  Veja, de forma anônima, quantas pessoas não-monogâmicas existem onde você
                  está. Prova de que você não está só.
                </p>
              </article>
              <article className="purpose-card">
                <span className="num">02</span>
                <h3>Conecte-se</h3>
                <p>
                  Quando fizer sentido, conecte-se com pessoas que compartilham do seu jeito
                  de se relacionar. Sem swipe, sem ranking, sem pressa.
                </p>
              </article>
              <article className="purpose-card">
                <span className="num">03</span>
                <h3>Com segurança</h3>
                <p>
                  Privacidade é inegociável. Seus dados ficam protegidos e você escolhe o
                  que aparece, para quem e quando.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
