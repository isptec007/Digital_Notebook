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
  BackLink,
  Empty,
  Feedback,
  IconTile,
  MeasureBadge,
  PageHeading,
  Panel,
  PanelHeading,
  Results,
  SearchField,
  TurmaSelect,
} from "@/components/caderneta/ui";
import { OcorrenciaForm } from "@/components/caderneta/ocorrencia-form";
import { formatDate, localDateTime, matches, recent, useCaderneta } from "@/lib/caderneta";
import { routes } from "@/lib/routes";

/** Lista ocorrências, apresenta os detalhes e inicia o seu registo ou edição. */
export default function Ocorrencias() {
  const data = useCaderneta();
  const { ocorrencias, alunos, turmas, medidas } = data;
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const createFromLink = params.get("nova") === "1";
  const [query, setQuery] = useState("");
  const [turmaFilter, setTurmaFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [editing, setEditing] = useState<"nova" | "editar" | null>(null);
  const [message, setMessage] = useState("");
  const ocorrencia = ocorrencias.find((item) => String(item.id) === id);
  const filtered = recent(ocorrencias).filter(
    (item) =>
      matches(query, item.titulo) &&
      (!turmaFilter ||
        item.alunos.some((aluno) => String(aluno.turma_id_na_ocorrencia) === turmaFilter)) &&
      (!dateFilter || localDateTime(item.ocorrida_em).startsWith(dateFilter)),
  );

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
  }

  const medidasDaOcorrencia = medidas.filter((item) => item.ocorrencia_id === ocorrencia?.id);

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
      {id ? (
        ocorrencia ? (
          <>
            <Panel>
              <PanelHeading
                title="Dados da ocorrência"
                action={<MeasureBadge count={medidasDaOcorrencia.length} />}
              />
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
                  <dd className="mt-1 text-sm font-medium">{ocorrencia.autor}</dd>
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
                      <ClipboardCheck aria-hidden="true" /> Ver medidas ({medidasDaOcorrencia.length})
                    </Link>
                  </Button>
                }
              />
              {ocorrencia.alunos.length ? (
                <ul className="divide-y border-t">
                  {ocorrencia.alunos.map((item) => {
                    const aluno = alunos.find((student) => student.id === item.aluno_id);
                    const turma = turmas.find((group) => group.id === item.turma_id_na_ocorrencia);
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
            <SearchField label="Pesquisar pelo título" value={query} onChange={setQuery} />
            <TurmaSelect
              turmas={turmas}
              aria-label="Filtrar por turma à data do facto"
              placeholder="Todas as turmas"
              value={turmaFilter}
              onChange={(event) => setTurmaFilter(event.target.value)}
              className="h-11 text-sm"
            />
            <Input
              type="date"
              aria-label="Filtrar por data"
              className="h-11 text-sm"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
            />
          </div>
          {filtered.length ? (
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
                    <TableCell className="hidden lg:table-cell">{item.alunos.length}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <MeasureBadge
                        count={medidas.filter((medida) => medida.ocorrencia_id === item.id).length}
                      />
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
          <Results count={filtered.length} singular="ocorrência" plural="ocorrências" />
        </Panel>
      )}
      {(editing || createFromLink) && (
        <OcorrenciaForm
          ocorrencia={editing === "editar" ? ocorrencia : undefined}
          data={data}
          onClose={close}
          onSaved={() => {
            clear();
            setMessage(editing === "editar" ? "Ocorrência actualizada." : "Ocorrência registada.");
          }}
        />
      )}
    </>
  );
}
