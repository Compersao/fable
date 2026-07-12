import type { Metadata } from "next";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a Constelação coleta, usa e protege seus dados.",
};

export default function PrivacidadePage() {
  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main className="prose">
        <div className="container">
          <h1>Política de privacidade</h1>
          <p>
            Esta página usa linguagem direta, sem metáforas. Privacidade é o fundamento deste
            projeto: a Constelação existe para uma comunidade que tem razões reais para
            proteger sua exposição.
          </p>

          <h2>O que coletamos</h2>
          <ul>
            <li>
              <strong>E-mail</strong> — para avisar quando o mapa abrir e enviar novidades do
              projeto.
            </li>
            <li>
              <strong>Cidade</strong> — para compor as contagens anônimas por cidade.
            </li>
            <li>
              <strong>Interesse em ser estrela-guia</strong> — se você marcar a opção.
            </li>
            <li>
              <strong>Origem do link</strong> — se você chegou por um link compartilhado
              (Instagram, WhatsApp), guardamos só essa palavra, nada mais.
            </li>
            <li>
              <strong>Data do cadastro</strong>.
            </li>
          </ul>

          <h2>O que nunca coletamos nem mostramos</h2>
          <ul>
            <li>Endereço exato ou localização precisa. Nunca pedimos, nunca guardamos.</li>
            <li>Nome, foto, perfil público. As constelações mostram contagens anônimas.</li>
            <li>Nada é vendido nem compartilhado com terceiros.</li>
          </ul>

          <h2>Detecção de cidade</h2>
          <p>
            Ao abrir a página de cadastro, tentamos sugerir sua cidade a partir do seu IP,
            usando o serviço externo ipwho.is. Seu IP é enviado a esse serviço apenas para
            essa consulta e nós não guardamos o resultado até você enviar o formulário. Se a
            detecção falhar ou estiver errada, você digita a cidade manualmente.
          </p>

          <h2>Cookies e rastreamento</h2>
          <p>
            O site não usa cookies de rastreamento nem analytics de terceiros. Existe um único
            cookie, técnico, usado apenas no painel administrativo interno.
          </p>

          <h2>Onde os dados ficam</h2>
          <p>
            Os cadastros ficam em um banco de dados do projeto, com acesso restrito à equipe.
            Não há integração com redes de anúncios.
          </p>

          <h2>Seus direitos (LGPD)</h2>
          <p>
            Você pode pedir a qualquer momento a confirmação, correção ou remoção dos seus
            dados. Até o lançamento dos e-mails transacionais, o canal para isso é mensagem
            direta para <strong>@compersao_</strong> no Instagram. A remoção apaga seu e-mail
            da lista e subtrai sua estrela das contagens.
          </p>

          <h2>Mudanças nesta política</h2>
          <p>
            Se esta política mudar, a data abaixo muda junto — e mudanças relevantes serão
            avisadas por e-mail a quem estiver na lista.
          </p>
          <p className="small muted">Última atualização: julho de 2026.</p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
