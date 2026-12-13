"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, ClipboardCheck, ClipboardList, UserRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ApiStatus,
  Empty,
  IconTile,
  PageControls,
  PageHeading,
  Panel,
  PanelHeading,
  SearchField,
} from "@/components/caderneta/ui";
import { formatDate } from "@/lib/formatacao";
import { queryPath, useApi, usePesquisa, validId } from "@/lib/api";
import type { Aluno, HistoricoAluno, Pagina } from "@/lib/contratos";
import { routes } from "@/lib/routes";

/** Reúne as ocorrências e as medidas pertencentes ao aluno seleccionado. */
export default function Historico() {
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const alunoId = params.get("aluno");
  const [page, setPage] = useState(1);
  const search = usePesquisa(query);
  const lista = useApi<Pagina<Aluno>>(queryPath("/alunos", { pesquisa: search, pagina: page }));
  const historico = useApi<HistoricoAluno>(
    validId(alunoId) ? "/alunos/" + alunoId + "/historico" : null,
  );
  const aluno = historico.data?.aluno;
  const found = lista.data?.data ?? [];
  const history = historico.data?.envolvimentos ?? [];
  const count = history.reduce((total, item) => total + item.medidas.length, 0);

  return (
    <>
      <PageHeading
        title="Histórico do aluno"
        description="Consulta as ocorrências de um aluno e as medidas aplicadas a esse aluno."
      />
      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.7fr)]">
        <Panel>
          <PanelHeading title="Seleccionar aluno" />
          <div className="px-5 pb-4 sm:px-6">
            <SearchField
              label="Pesquisar nome ou número de processo"
              value={query}
              onChange={(value) => {
                setQuery(value);
                setPage(1);
              }}
            />
          </div>
          {lista.loading || lista.error ? (
            <ApiStatus request={lista} />
          ) : found.length ? (
            <ul className="max-h-72 divide-y overflow-y-auto border-t xl:max-h-[460px]">
              {found.map((item) => (
                <li key={item.id}>
                  <Link
                    href={routes.historico + "?aluno=" + item.id}
                    scroll={false}
                    aria-current={item.id === aluno?.id ? "true" : undefined}
                    className="flex min-h-14 items-center gap-3 px-5 py-2 outline-offset-[-3px] hover:bg-muted aria-[current=true]:bg-accent sm:px-6"
                  >
                    <span className="min-w-0 grow">
                      <span className="block text-sm font-semibold">{item.nome}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.numero_processo}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty
              icon={UserRound}
              title="Nenhum aluno encontrado"
              description="Confere o nome ou o número de processo."
              action={
                query && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setQuery("");
                      setPage(1);
                    }}
                  >
                    Limpar pesquisa
                  </Button>
                )
              }
            />
          )}
          {lista.data && <PageControls meta={lista.data.meta} onPage={setPage} label="alunos" />}
        </Panel>

        {historico.loading || (historico.error && historico.error.status !== 404) ? (
          <ApiStatus request={historico} />
        ) : aluno ? (
          <div className="grid min-w-0 gap-5">
            <Panel>
              <PanelHeading
                title={aluno.nome}
                description={aluno.numero_processo + " · Turma actual " + aluno.turma.nome}
                action={
                  <Button asChild variant="outline">
                    <Link href={routes.alunos + "?id=" + aluno.id}>
                      Abrir ficha <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                }
              />
            </Panel>
            <Panel>
              <PanelHeading
                title="Registos cronológicos"
                description={history.length + " ocorrência(s) · " + count + " medida(s) individual(is)"}
              />
              {history.length ? (
                <ol className="divide-y border-t">
                  {history.map(
                    ({ ocorrencia: item, medidas: measures, turmaNaOcorrencia: turmaHistorica }) => {
                      return (
                        <li key={item.id} className="grid gap-3 px-5 py-4 sm:px-6">
                          <div className="flex items-start gap-3">
                            <IconTile icon={ClipboardList} accent />
                            <div className="min-w-0 grow">
                              <p className="text-xs text-muted-foreground">
                                {formatDate(item.ocorrida_em, true)}
                              </p>
                              <Link
                                href={routes.ocorrencias + "?id=" + item.id}
                                className="mt-0.5 inline-block rounded-sm text-sm font-semibold underline decoration-transparent underline-offset-4 hover:decoration-current"
                              >
                                {item.titulo}
                              </Link>
                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {item.local} · Turma à data do facto {turmaHistorica?.nome}
                              </p>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                              <Link
                                href={routes.ocorrencias + "?id=" + item.id}
                                aria-label={"Consultar ocorrência " + item.titulo}
                              >
                                <ArrowRight aria-hidden="true" />
                              </Link>
                            </Button>
                          </div>
                          {measures.length ? (
                            <ul className="grid gap-3 rounded-lg bg-muted p-3 sm:ml-13">
                              {measures.map((medida) => (
                                <li key={medida.id} className="flex items-start gap-2">
                                  <ClipboardCheck
                                    className="mt-0.5 size-4 shrink-0 text-accent-foreground"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <p className="text-xs font-medium text-muted-foreground">
                                      Medida · {formatDate(medida.data_decisao)}
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap">
                                      {medida.descricao}
                                    </p>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-xs text-muted-foreground sm:ml-13">
                              Sem medidas para este aluno nesta ocorrência.
                            </p>
                          )}
                        </li>
                      );
                    },
                  )}
                </ol>
              ) : (
                <Empty
                  icon={BookOpen}
                  title="Sem ocorrências no histórico"
                  description="Os registos em que este aluno estiver envolvido aparecem aqui."
                />
              )}
            </Panel>
          </div>
        ) : (
          <Panel>
            <Empty
              icon={BookOpen}
              title={alunoId ? "Aluno não encontrado" : "Selecciona um aluno"}
              description="Usa a pesquisa para localizar a ficha e consultar o histórico."
            />
          </Panel>
        )}
      </div>
    </>
  );
}
