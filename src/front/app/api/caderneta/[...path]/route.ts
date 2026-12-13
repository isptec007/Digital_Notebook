import { NextRequest, NextResponse } from "next/server";

const sessionCookie = "lukaya_sessao";
const sessionMaxAge = 30 * 24 * 60 * 60;
const headers = { "Cache-Control": "no-store" };
const paths = {
  GET: /^(?:auth\/me|visao-geral|turmas(?:\/\d+)?|alunos(?:\/\d+(?:\/historico)?)?|ocorrencias(?:\/\d+(?:\/medidas)?)?)$/,
  POST: /^(?:auth\/(?:login|signup|logout)|turmas|alunos|ocorrencias(?:\/\d+\/medidas)?)$/,
  PUT: /^(?:turmas\/\d+|alunos\/\d+|ocorrencias\/\d+(?:\/medidas\/\d+)?)$/,
};
type Method = keyof typeof paths;
type Context = { params: Promise<{ path: string[] }> };

/** Devolve erros do gateway sem cache nem informação interna do backend. */
function error(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers });
}

/** Aceita pedidos de escrita da mesma origem, incluindo o endereço publicado pelo Docker. */
function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  return (
    !origin ||
    origin === request.nextUrl.origin ||
    origin === "http://" + host ||
    origin === "https://" + host
  );
}

/** Encaminha as rotas do MVP e mantém o token AdonisJS num cookie HTTP-only. */
async function forward(request: NextRequest, context: Context, method: Method) {
  const path = (await context.params).path.join("/");
  if (!paths[method].test(path)) return error("Rota indisponível.", 404);
  if (method !== "GET" && !sameOrigin(request)) return error("Origem do pedido inválida.", 403);

  const login = path === "auth/login";
  const publicAuth = login || path === "auth/signup";
  const logout = path === "auth/logout";
  const token = request.cookies.get(sessionCookie)?.value;
  if (!publicAuth && !token) return error("Inicia sessão para continuar.", 401);

  const upstreamHeaders = new Headers({ Accept: "application/json" });
  if (token && !publicAuth) upstreamHeaders.set("Authorization", "Bearer " + token);
  let body: string | undefined;
  if (method !== "GET" && !logout) {
    if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json")
      return error("Envia os dados em JSON.", 415);
    upstreamHeaders.set("Content-Type", "application/json");
    body = await request.text();
  }

  const backend = process.env.API_BACKEND_URL || "http://127.0.0.1:3333";
  let upstream: Response;
  try {
    const url = new URL("/api/v1/" + path, backend);
    url.search = request.nextUrl.search;
    upstream = await fetch(url, {
      method,
      headers: upstreamHeaders,
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return error("Não foi possível comunicar com o backend. Tenta novamente.", 503);
  }

  if (upstream.status >= 500)
    return error("O backend não conseguiu concluir o pedido. Tenta novamente.", 502);
  if (login && upstream.ok) {
    const result = await upstream.json().catch(() => null);
    if (typeof result?.token !== "string") return error("Resposta de sessão inválida.", 502);
    const response = NextResponse.json(result.user, { headers });
    response.cookies.set(sessionCookie, result.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      maxAge: sessionMaxAge,
      path: "/",
    });
    return response;
  }

  const response = new NextResponse(upstream.body, {
    status: upstream.status,
    headers: { ...headers, "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
  });
  if (
    !publicAuth &&
    (upstream.status === 401 ||
      (path === "auth/me" && upstream.status === 403) ||
      (logout && (upstream.ok || upstream.status === 403)))
  )
    response.cookies.delete(sessionCookie);
  return response;
}

/** Consulta um recurso autorizado. */
export function GET(request: NextRequest, context: Context) {
  return forward(request, context, "GET");
}

/** Inicia ou termina a sessão, ou cria um registo. */
export function POST(request: NextRequest, context: Context) {
  return forward(request, context, "POST");
}

/** Actualiza um registo existente. */
export function PUT(request: NextRequest, context: Context) {
  return forward(request, context, "PUT");
}
