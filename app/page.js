import { Suspense } from "react";
import Confetti from "./confetti";

async function getTotalConteudos() {
  try {
    const response = await fetch(
      // strategy=new é obrigatório: a estratégia padrão (relevant) conta só os recentes.
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    const total = response.headers.get("x-pagination-total-rows");
    return response.ok && total ? Number(total) : null;
  } catch {
    return null;
  }
}

async function TotalConteudos() {
  const total = await getTotalConteudos();

  return total === null
    ? "Não foi possível carregar o total de conteúdos publicados."
    : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`;
}

export default function Home() {
  return (
    <>
      <Confetti />
      <header>
        <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M19 4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14Zm1 5.62h-7c-.55 0-1.16-.42-1.35-.93L10.65 6H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.62Z"
          />
        </svg>
        TabNews
      </header>
      <main>
        <div className="icon" aria-hidden="true">
          🚧
        </div>
        <h1>Página indisponível</h1>
        <p>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <p className="total">
          {/* A página é enviada sem esperar a API; o total chega por streaming. */}
          <Suspense fallback="Carregando o total de conteúdos publicados...">
            <TotalConteudos />
          </Suspense>
        </p>
        <a className="button" href="https://www.tabnews.com.br">
          Visitar o site oficial
        </a>
      </main>
    </>
  );
}
