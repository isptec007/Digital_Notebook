"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap, Pencil, Plus, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ApiStatus,
  Empty,
  Feedback,
  Field,
  FormModal,
  IconTile,
  PageHeading,
  Panel,
  PanelHeading,
  Results,
  SearchField,
  textField,
} from "@/components/caderneta/ui";
import { api, ApiError, useApi } from "@/lib/api";
import { matches } from "@/lib/formatacao";
import type { TurmaListado } from "@/lib/contratos";
import { routes } from "@/lib/routes";

/** Lista turmas e liga cada uma aos seus alunos. */
export default function Turmas() {
  const request = useApi<TurmaListado[]>("/turmas");
  const turmas = request.data ?? [];
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<TurmaListado | "nova" | null>(null);
  const [message, setMessage] = useState("");
  const turma = editing && editing !== "nova" ? editing : null;
  const filtered = turmas.filter((item) => matches(query, item.codigo, item.nome, item.ano_lectivo));

  /** Guarda a turma após confirmar os dados e a unicidade do código. */
  async function save(data: FormData) {
    const fields = {
      nome: textField(data, "nome"),
      codigo: textField(data, "codigo"),
      ano_lectivo: textField(data, "ano_lectivo"),
    };
    if (!fields.nome || !fields.codigo || !fields.ano_lectivo)
      return "Preenche o nome, o código e o ano lectivo.";
    try {
      await api(turma ? "/turmas/" + turma.id : "/turmas", {
        method: turma ? "PUT" : "POST",
        body: fields,
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 409)
        return "Já existe uma turma com este código. Introduz um código diferente.";
      throw error;
    }
    request.reload();
    setQuery("");
    setMessage(turma ? "Turma actualizada." : "Turma cadastrada.");
  }

  return (
    <>
      <PageHeading
        title="Gestão de turmas"
        description="Cadastra turmas, actualiza a sua identificação e consulta os alunos associados."
        action={
          <Button
            size="lg"
            onClick={() => {
              setMessage("");
              setEditing("nova");
            }}
          >
            <Plus aria-hidden="true" /> Nova turma
          </Button>
        }
      />
      <Feedback message={message} />
      <Panel>
        <PanelHeading title="Turmas cadastradas" />
        <div className="max-w-lg px-5 pb-5 sm:px-6">
          <SearchField label="Pesquisar nome, código ou ano lectivo" value={query} onChange={setQuery} />
        </div>
        {request.loading || request.error ? (
          <ApiStatus request={request} />
        ) : filtered.length ? (
          <Table className="border-t">
            <TableHeader>
              <TableRow className="bg-muted/70">
                <TableHead className="pl-5 sm:pl-6" scope="col">
                  Turma
                </TableHead>
                <TableHead scope="col" className="hidden sm:table-cell">
                  Ano lectivo
                </TableHead>
                <TableHead scope="col" className="hidden md:table-cell">
                  Alunos
                </TableHead>
                <TableHead className="pr-5 text-right sm:pr-6" scope="col">
                  Acções
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => {
                const count = item.total_alunos;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="py-2.5 pl-5 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:block">
                          <IconTile icon={GraduationCap} accent />
                        </span>
                        <div>
                          <p className="font-semibold wrap-anywhere whitespace-normal">{item.nome}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.codigo}
                            <span className="sm:hidden"> · {item.ano_lectivo}</span>
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{item.ano_lectivo}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="inline-flex items-center gap-2 text-muted-foreground">
                        <Users className="size-4" aria-hidden="true" />
                        {count}
                      </span>
                    </TableCell>
                    <TableCell className="pr-3 text-right sm:pr-6">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={"Editar turma " + item.nome}
                        title="Editar turma"
                        onClick={() => {
                          setMessage("");
                          setEditing(item);
                        }}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                      <Button asChild variant="ghost" size="icon">
                        <Link
                          href={routes.alunos + "?turma=" + item.id}
                          aria-label={"Ver alunos da turma " + item.nome}
                          title="Ver alunos"
                        >
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <Empty
            icon={GraduationCap}
            title="Nenhuma turma encontrada"
            description="Experimenta outro nome, código ou ano lectivo."
            action={
              query && (
                <Button variant="outline" onClick={() => setQuery("")}>
                  Limpar pesquisa
                </Button>
              )
            }
          />
        )}
        {request.data && <Results count={filtered.length} singular="turma" plural="turmas" />}
      </Panel>
      {editing && (
        <FormModal
          title={turma ? "Editar turma" : "Nova turma"}
          description="Preenche os campos obrigatórios para identificar a turma."
          onClose={() => setEditing(null)}
          onSave={save}
        >
          <Field id="turma-nome" label="Nome da turma">
            <Input
              id="turma-nome"
              name="nome"
              defaultValue={turma?.nome}
              placeholder="Ex. 10.ª C"
              required
              maxLength={255}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="turma-codigo" label="Código único">
              <Input
                id="turma-codigo"
                name="codigo"
                defaultValue={turma?.codigo}
                placeholder="Ex. 10C"
                required
                maxLength={40}
              />
            </Field>
            <Field id="turma-ano" label="Ano lectivo">
              <Input
                id="turma-ano"
                name="ano_lectivo"
                defaultValue={turma?.ano_lectivo}
                placeholder="Ex. 2026/2027"
                required
                maxLength={255}
              />
            </Field>
          </div>
        </FormModal>
      )}
    </>
  );
}
