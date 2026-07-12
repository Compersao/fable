import type { Metadata } from "next";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getStore } from "@/lib/db";
import { isAdminAuthenticated, loginAction, logoutAction } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Painel interno",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ erro?: string }>;
};

export default async function AdminPage({ searchParams }: Props) {
  const { erro } = await searchParams;
  const hasPassword = Boolean(process.env.ADMIN_PASSWORD);
  const authenticated = await isAdminAuthenticated();

  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main className="admin">
        <div className="container">
          <span className="kicker">Painel interno</span>
          <h1 className="display" style={{ marginTop: "0.6rem" }}>
            A visão de dentro
          </h1>

          {!hasPassword && (
            <div className="notice-box">
              <p>
                O painel está desativado porque <code>ADMIN_PASSWORD</code> não foi definida.
              </p>
              <p style={{ marginTop: "0.6rem" }}>
                Crie um arquivo <code>.env.local</code> na raiz do projeto com{" "}
                <code>ADMIN_PASSWORD=sua-senha</code> e reinicie o servidor.
              </p>
            </div>
          )}

          {hasPassword && !authenticated && (
            <form className="admin-login" action={loginAction}>
              {erro && (
                <p className="form-feedback error" role="alert">
                  Senha incorreta.
                </p>
              )}
              <div className="field">
                <label htmlFor="password">Senha</label>
                <input id="password" name="password" type="password" autoComplete="current-password" required />
              </div>
              <button className="btn btn-primary" type="submit">
                Entrar
              </button>
            </form>
          )}

          {hasPassword && authenticated && <AdminDashboard />}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function AdminDashboard() {
  const store = getStore();
  const total = store.getNationalCount();
  const weekly = store.getNationalWeeklyCount();
  const guides = store.getGuideCount();
  const cities = store.getCityAggregates();

  return (
    <>
      <div className="admin-metrics">
        <div className="metric-card">
          <div className="value">{total.toLocaleString("pt-BR")}</div>
          <div className="label">Cadastros</div>
        </div>
        <div className="metric-card">
          <div className="value">{weekly.toLocaleString("pt-BR")}</div>
          <div className="label">Últimos 7 dias</div>
        </div>
        <div className="metric-card">
          <div className="value">{guides.toLocaleString("pt-BR")}</div>
          <div className="label">Estrelas-guia</div>
        </div>
        <div className="metric-card">
          <div className="value">{cities.length.toLocaleString("pt-BR")}</div>
          <div className="label">Cidades</div>
        </div>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th scope="col">Cidade</th>
            <th scope="col">UF</th>
            <th scope="col" className="num">
              Cadastros
            </th>
          </tr>
        </thead>
        <tbody>
          {cities.length === 0 && (
            <tr>
              <td colSpan={3} className="muted">
                Nenhum cadastro ainda.
              </td>
            </tr>
          )}
          {cities.map((c) => (
            <tr key={`${c.cityName}-${c.cityUf}`}>
              <td>{c.cityName}</td>
              <td>{c.cityUf}</td>
              <td className="num">{c.count.toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <form action={logoutAction} style={{ marginTop: "2rem" }}>
        <button className="btn btn-ghost" type="submit">
          Sair
        </button>
      </form>
    </>
  );
}
