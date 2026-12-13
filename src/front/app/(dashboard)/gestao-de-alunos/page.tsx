"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, Pencil, Plus, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ApiStatus,
  BackLink,
  Empty,
  Feedback,
  Field,
  FormModal,
  IconTile,
  PageHeading,
  Panel,
  PanelHeading,
  PageControls,
  SearchField,
  TurmaSelect,
  textField,
} from "@/components/caderneta/ui";
import { api, ApiError, queryPath, useApi, usePesquisa, validId } from "@/lib/api";
import type { Aluno, Pagina, Turma } from "@/lib/contratos";
import { routes } from "@/lib/routes";

/** Pesquisa alunos e mantém a ficha, a edição e o histórico ligados entre si. */
export default function Alunos() {
  const turmasRequest = useApi<Turma[]>("/turmas");
  const turmas = turmasRequest.data ?? [];
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const turmaParam = params.get("turma") ?? "";
  const createFromLink = params.get("novo") === "1";
  const [query, setQuery] = useState("");
  const [chosenTurma, setChosenTurma] = useState<{ source: string; value: string }>();
  const [editing, setEditing] = useState<Aluno | "novo" | null>(null);
  const [message, setMessage] = useState("");
  const turmaFilter = chosenTurma?.source === turmaParam ? chosenTurma.value : turmaParam;
  const [page, setPage] = useState(1);
  const search = usePesquisa(query);
  const lista = useApi<Pagina<Aluno>>(
    id ? null : queryPath("/alunos", { pesquisa: search, turma_id: turmaFilter, pagina: page }),
  );
  const ficha = useApi<Aluno>(validId(id) ? "/alunos/" + id : null);
  const aluno = ficha.data;
  const turmaActual = aluno?.turma;
  const editAluno = editing && editing !== "novo" ? editing : null;
  const filtered = lista.data?.data ?? [];

  /** Mantém os filtros ao fechar um formulário. */
  function close() {
    setEditing(null);
    if (createFromLink) {
      const updated = new URLSearchParams(params.toString());
      updated.delete("novo");
      router.replace(routes.alunos + (updated.size ? "?" + updated.toString() : ""), { scroll: false });
    }
  }

  /** Cria ou actualiza a ficha, mantendo o histórico da turma nas ocorrências. */
  async function save(data: FormData) {
    const fields = {
      nome: textField(data, "nome"),
      numero_processo: textField(data, "numero_processo"),
      turma_id: Number(data.get("turma_id")),
    };
    if (!fields.nome || !fields.numero_processo || !turmas.some((item) => item.id === fields.turma_id))
      return "Preenche o nome, o número de processo e selecciona uma turma.";
    try {
      await api(editAluno ? "/alunos/" + editAluno.id : "/alunos", {
        method: editAluno ? "PUT" : "POST",
        body: fields,
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 409)
        return "Este número de processo já pertence a outro aluno. Confere o número e volta a tentar.";
      throw error;
    }
    if (editAluno) ficha.reload();
    else lista.reload();
    setPage(1);
    setQuery("");
    setMessage(editAluno ? "Ficha do aluno actualizada." : "Aluno cadastrado.");
  }

  const tableHref = routes.alunos + (turmaFilter ? "?turma=" + turmaFilter : "");

  return (
    <>
      {id ? <BackLink href={tableHref}>Voltar aos alunos</BackLink> : null}
      <PageHeading
        title={aluno?.nome ?? (id ? "Ficha do aluno" : "Gestão de alunos")}
        description={
          id
            ? "Identificação, turma actual e acesso ao histórico individual."
            : "Pesquisa por nome ou número de processo e gere as fichas dos alunos."
        }
        action={
          aluno ? (
            <Button
              size="lg"
              onClick={() => {
                setMessage("");
                setEditing(aluno);
              }}
            >
              <Pencil aria-hidden="true" /> Editar aluno
            </Button>
          ) : (
            !id && (
              <Button
                size="lg"
                onClick={() => {
                  setMessage("");
                  setEditing("novo");
                }}
                disabled={!turmas.length}
              >
                <Plus aria-hidden="true" /> Novo aluno
              </Button>
            )
          )
        }
      />
      <Feedback message={message} />
      {turmasRequest.error && <ApiStatus request={turmasRequest} />}
      {id ? (
        <Panel>
          {ficha.loading || (ficha.error && ficha.error.status !== 404) ? (
            <ApiStatus request={ficha} />
          ) : aluno ? (
            <>
              <PanelHeading
                title="Dados do aluno"
                action={
                  <Button asChild variant="outline">
                    <Link href={routes.historico + "?aluno=" + aluno.id}>
                      <BookOpen aria-hidden="true" /> Ver histórico
                    </Link>
                  </Button>
                }
              />
              <dl className="grid gap-4 border-t p-5 sm:grid-cols-3 sm:p-6">
                <div>
                  <dt className="text-sm text-muted-foreground">Número de processo</dt>
                  <dd className="mt-1 font-semibold">{aluno.numero_processo}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Turma actual</dt>
                  <dd className="mt-1 font-semibold">{turmaActual?.nome}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Ano lectivo</dt>
                  <dd className="mt-1 font-semibold">{turmaActual?.ano_lectivo}</dd>
                </div>
              </dl>
            </>
          ) : (
            <Empty
              icon={Users}
              title="Aluno não encontrado"
              description="Volta à lista e selecciona um aluno disponível."
            />
          )}
        </Panel>
      ) : (
        <Panel>
          <PanelHeading title="Alunos cadastrados" />
          <div className="grid gap-3 px-5 pb-5 sm:grid-cols-[minmax(0,1fr)_220px] sm:px-6">
            <SearchField
              label="Pesquisar nome ou número de processo"
              value={query}
              onChange={(value) => {
                setQuery(value);
                setPage(1);
              }}
            />
            <TurmaSelect
              turmas={turmas}
              aria-label="Filtrar por turma actual"
              placeholder="Todas as turmas"
              value={turmaFilter}
              className="h-11 text-sm"
              onChange={(event) => {
                setChosenTurma({ source: turmaParam, value: event.target.value });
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
                    Aluno
                  </TableHead>
                  <TableHead className="hidden sm:table-cell" scope="col">
                    N.º de processo
                  </TableHead>
                  <TableHead className="hidden md:table-cell" scope="col">
                    Turma actual
                  </TableHead>
                  <TableHead className="pr-5 text-right sm:pr-6" scope="col">
                    Ficha
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="py-2.5 pl-5 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:block">
                          <IconTile icon={Users} />
                        </span>
                        <div>
                          <p className="font-semibold wrap-anywhere whitespace-normal">{item.nome}</p>
                          <p className="mt-1 text-xs text-muted-foreground sm:hidden">
                            {item.numero_processo} · {item.turma.nome}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{item.numero_processo}</TableCell>
                    <TableCell className="hidden md:table-cell">{item.turma.nome}</TableCell>
                    <TableCell className="pr-3 text-right sm:pr-6">
                      <Button variant="ghost" size="icon" asChild>
                        <Link
                          href={tableHref + (turmaFilter ? "&id=" : "?id=") + item.id}
                          aria-label={"Abrir ficha de " + item.nome}
                          title="Abrir ficha"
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
              icon={turmas.length ? Users : GraduationCap}
              title="Nenhum aluno encontrado"
              description={
                turmas.length
                  ? "Experimenta outra pesquisa ou escolhe uma turma diferente."
                  : "Cadastra uma turma antes de adicionar alunos."
              }
              action={
                turmas.length ? (
                  (query || turmaFilter) && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setQuery("");
                        setPage(1);
                        setChosenTurma({ source: turmaParam, value: "" });
                      }}
                    >
                      Limpar filtros
                    </Button>
                  )
                ) : (
                  <Button asChild variant="outline">
                    <Link href={routes.turmas}>Gerir turmas</Link>
                  </Button>
                )
              }
            />
          )}
          {lista.data && <PageControls meta={lista.data.meta} onPage={setPage} label="alunos" />}
        </Panel>
      )}
      {(editing || (createFromLink && turmasRequest.data)) && (
        <FormModal
          title={editAluno ? "Editar aluno" : "Novo aluno"}
          description="Preenche os dados para identificar o aluno e a sua turma actual."
          onClose={close}
          onSave={save}
        >
          <Field id="aluno-nome" label="Nome completo">
            <Input id="aluno-nome" name="nome" defaultValue={editAluno?.nome} required maxLength={255} />
          </Field>
          <Field id="aluno-processo" label="Número de processo">
            <Input
              id="aluno-processo"
              name="numero_processo"
              defaultValue={editAluno?.numero_processo}
              placeholder="Ex. P-2026-013"
              required
              maxLength={255}
            />
          </Field>
          <Field id="aluno-turma" label="Turma actual">
            <TurmaSelect
              id="aluno-turma"
              name="turma_id"
              turmas={turmas}
              placeholder="Seleccionar turma"
              required
              defaultValue={editAluno?.turma_id ?? turmaFilter}
            />
          </Field>
        </FormModal>
      )}
    </>
  );
}
