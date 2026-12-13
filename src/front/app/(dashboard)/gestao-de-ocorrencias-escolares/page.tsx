"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Pencil,
  Plus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ApiStatus,
  BackLink,
  Empty,
  Feedback,
  IconTile,
  MeasureBadge,
  PageHeading,
  Panel,
  PanelHeading,
  PageControls,
  SearchField,
  TurmaSelect,
} from "@/components/caderneta/ui";
import { OcorrenciaForm } from "@/components/caderneta/ocorrencia-form";
import { formatDate } from "@/lib/formatacao";
import { queryPath, useApi, usePesquisa, validId } from "@/lib/api";
import type { OcorrenciaDetalhe, OcorrenciaListada, Pagina, Turma } from "@/lib/contratos";
import { routes } from "@/lib/routes";

/** Lista ocorrências, apresenta os detalhes e inicia o seu registo ou edição. */
export default function Ocorrencias() {
  const turmasRequest = useApi<Turma[]>("/turmas");
  const turmas = turmasRequest.data ?? [];
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const createFromLink = params.get("nova") === "1";
  const [query, setQuery] = useState("");
  const [turmaFilter, setTurmaFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [editing, setEditing] = useState<"nova" | "editar" | null>(null);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);
  const search = usePesquisa(query);
  const lista = useApi<Pagina<OcorrenciaListada>>(
    id
      ? null
      : queryPath("/ocorrencias", {
          pesquisa: search,
          turma_id: turmaFilter,
          data: dateFilter,
          pagina: page,
        }),
  );
  const detalhe = useApi<OcorrenciaDetalhe>(validId(id) ? "/ocorrencias/" + id : null);
  const ocorrencia = detalhe.data;
  const filtered = lista.data?.data ?? [];

  /** Fecha o registo e remove o atalho da barra de endereço quando aplicável. */
  function close() {
    setEditing(null);
    if (createFromLink) router.replace(routes.ocorrencias, { scroll: false });
  }

  /** Repõe os filtros para que os registos recém-criados apareçam na lista. */
  function clear() {
    setQuery("");
    setTurmaFilter("");
    setDateFilter("");
    setPage(1);
  }

  const totalMedidas =
    ocorrencia?.envolvidos.reduce((total, item) => total + item.medidas.length, 0) ?? 0;

  return (
    <>
      {id && <BackLink href={routes.ocorrencias}>Voltar às ocorrências</BackLink>}
      <PageHeading
        title={ocorrencia?.titulo ?? (id ? "Detalhes da ocorrência" : "Ocorrências escolares")}
        description={
          id
            ? "Consulta os dados do facto e os alunos envolvidos."
            : "Regista acontecimentos escolares e consulta os envolvidos e as medidas aplicadas."
        }
        action={
          ocorrencia ? (
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                setMessage("");
                setEditing("editar");
              }}
            >
              <Pencil aria-hidden="true" /> Editar ocorrência
            </Button>
          ) : (
            !id && (
              <Button
                size="lg"
                onClick={() => {
                  setMessage("");
                  setEditing("nova");
                }}
              >
                <Plus aria-hidden="true" /> Nova ocorrência
              </Button>
            )
          )
        }
      />
      <Feedback message={message} />
      {turmasRequest.error && <ApiStatus request={turmasRequest} />}
      {id ? (
        detalhe.loading || (detalhe.error && detalhe.error.status !== 404) ? (
          <ApiStatus request={detalhe} />
        ) : ocorrencia ? (
          <>
            <Panel>
              <PanelHeading title="Dados da ocorrência" action={<MeasureBadge count={totalMedidas} />} />
              <dl className="grid gap-4 border-t px-5 pt-5 sm:grid-cols-3 sm:px-6">
                <div>
                  <dt className="text-sm text-muted-foreground">Data e hora</dt>
                  <dd className="mt-1 inline-flex items-center gap-2 text-sm font-medium">
                    <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                    {formatDate(ocorrencia.ocorrida_em, true)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Local</dt>
                  <dd className="mt-1 text-sm font-medium">{ocorrencia.local}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Registada por</dt>
                  <dd className="mt-1 text-sm font-medium">{ocorrencia.autor.nome ?? "—"}</dd>
                </div>
              </dl>
              <div className="px-5 py-5 sm:px-6">
                <h3 className="text-sm font-semibold">Descrição</h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-muted-foreground">
                  {ocorrencia.descricao}
                </p>
              </div>
            </Panel>
            <Panel>
              <PanelHeading
                title="Alunos envolvidos"
                action={
                  <Button asChild variant="outline">
                    <Link href={routes.medidas + "?ocorrencia=" + ocorrencia.id}>
                      <ClipboardCheck aria-hidden="true" /> Ver medidas ({totalMedidas})
                    </Link>
                  </Button>
                }
              />
              {ocorrencia.envolvidos.length ? (
                <ul className="divide-y border-t">
                  {ocorrencia.envolvidos.map((item) => {
                    const aluno = item.aluno;
                    const turma = item.turmaNaOcorrencia;
                    return (
                      <li key={item.aluno_id}>
                        <Link
                          href={routes.historico + "?aluno=" + item.aluno_id}
                          className="flex items-center gap-3 px-5 py-3 outline-offset-[-3px] hover:bg-muted sm:px-6"
                        >
                          <IconTile icon={Users} />
                          <span className="grow">
                            <span className="block text-sm font-semibold">{aluno?.nome}</span>
                            <span className="mt-1 block text-xs text-muted-foreground">
                              Turma à data do facto · {turma?.nome}
                            </span>
                          </span>
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <Empty
                  icon={Users}
                  title="Sem alunos associados"
                  description="Edita esta ocorrência se precisares de acrescentar alunos envolvidos."
                />
              )}
            </Panel>
          </>
        ) : (
          <Panel>
            <Empty
              icon={ClipboardList}
              title="Ocorrência não encontrada"
              description="Volta à lista e selecciona um registo disponível."
            />
          </Panel>
        )
      ) : (
        <Panel>
          <PanelHeading title="Registos de ocorrências" />
          <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2 sm:px-6 xl:grid-cols-[minmax(0,1fr)_200px_180px]">
            <SearchField
              label="Pesquisar pelo título"
              value={query}
              onChange={(value) => {
                setQuery(value);
                setPage(1);
              }}
            />
            <TurmaSelect
              turmas={turmas}
              aria-label="Filtrar por turma à data do facto"
              placeholder="Todas as turmas"
              value={turmaFilter}
              onChange={(event) => {
                setTurmaFilter(event.target.value);
                setPage(1);
              }}
              className="h-11 text-sm"
            />
            <Input
              type="date"
              aria-label="Filtrar por data"
              className="h-11 text-sm"
              value={dateFilter}
              onChange={(event) => {
                setDateFilter(event.target.value);
                setPage(1);
              }}
            />
          </div>
          {lista.loading || lista.error ? (
            <ApiStatus request={lista} />
          ) : filtered.length ? (
            <Table className="border-t">
              <TableHeader>
                <TableRow className="bg-muted/70">
                  <TableHead className="pl-5 sm:pl-6" scope="col">
                    Ocorrência
                  </TableHead>
                  <TableHead className="hidden md:table-cell" scope="col">
                    Data e hora
                  </TableHead>
                  <TableHead className="hidden lg:table-cell" scope="col">
                    Alunos
                  </TableHead>
                  <TableHead className="hidden sm:table-cell" scope="col">
                    Medidas
                  </TableHead>
                  <TableHead className="pr-5 text-right sm:pr-6" scope="col">
                    Consultar
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="py-2.5 pl-5 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:block">
                          <IconTile icon={ClipboardList} accent />
                        </span>
                        <div>
                          <p className="font-semibold wrap-anywhere whitespace-normal">{item.titulo}</p>
                          <p className="mt-1 text-xs whitespace-normal text-muted-foreground">
                            {item.local}
                            <span className="md:hidden"> · {formatDate(item.ocorrida_em)}</span>
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {formatDate(item.ocorrida_em, true)}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{item.total_envolvidos}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <MeasureBadge count={Number(item.tem_medidas)} />
                    </TableCell>
                    <TableCell className="pr-3 text-right sm:pr-6">
                      <Button variant="ghost" size="icon" asChild>
                        <Link
                          href={routes.ocorrencias + "?id=" + item.id}
                          aria-label={"Consultar ocorrência " + item.titulo}
                          title="Consultar ocorrência"
                        >
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Empty
              icon={ClipboardList}
              title="Nenhuma ocorrência encontrada"
              description="Experimenta outro título, altera a data ou selecciona uma turma diferente."
              action={
                (query || dateFilter || turmaFilter) && (
                  <Button variant="outline" onClick={clear}>
                    Limpar filtros
                  </Button>
                )
              }
            />
          )}
          {lista.data && <PageControls meta={lista.data.meta} onPage={setPage} label="ocorrências" />}
        </Panel>
      )}
      {((editing === "editar" && ocorrencia) || editing === "nova" || createFromLink) && (
        <OcorrenciaForm
          ocorrencia={editing === "editar" ? ocorrencia : undefined}
          turmas={turmas}
          onClose={close}
          onSaved={() => {
            clear();
            if (editing === "editar") detalhe.reload();
            else lista.reload();
            setMessage(editing === "editar" ? "Ocorrência actualizada." : "Ocorrência registada.");
          }}
        />
      )}
    </>
  );
}
