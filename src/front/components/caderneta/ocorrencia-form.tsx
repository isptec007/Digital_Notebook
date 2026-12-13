"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiStatus, Field, FormModal, PageControls, SearchField, TurmaSelect, textField } from "./ui";
import { localDateTime } from "@/lib/formatacao";
import { api, ApiError, queryPath, useApi, usePesquisa } from "@/lib/api";
import type { Aluno, Envolvimento, OcorrenciaDetalhe, Pagina, Turma } from "@/lib/contratos";

/** Edita a ocorrência e permite seleccionar alunos de várias turmas. */
export function OcorrenciaForm({
  ocorrencia,
  turmas,
  onClose,
  onSaved,
}: {
  ocorrencia?: OcorrenciaDetalhe;
  turmas: Turma[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const search = usePesquisa(query);
  const alunos = useApi<Pagina<Aluno>>(queryPath("/alunos", { pesquisa: search, pagina: page }));
  const [envolvidos, setEnvolvidos] = useState<(Envolvimento & { aluno: Aluno })[]>(
    ocorrencia?.envolvidos ?? [],
  );
  const protectedIds = new Set(
    ocorrencia?.envolvidos.filter((item) => item.medidas.length).map((item) => item.aluno_id),
  );
  const options = new Map(envolvidos.map((item) => [item.aluno_id, item.aluno]));
  for (const aluno of alunos.data?.data ?? []) options.set(aluno.id, aluno);

  /** Adiciona ou remove um envolvimento e sugere a turma actual na primeira associação. */
  function toggle(aluno: Aluno, checked: boolean) {
    setEnvolvidos((current) =>
      checked
        ? [...current, { aluno, aluno_id: aluno.id, turma_id_na_ocorrencia: aluno.turma_id }]
        : current.filter((item) => item.aluno_id !== aluno.id),
    );
  }

  /** Valida o formulário e deixa o backend preservar a autoria e o histórico. */
  async function save(form: FormData) {
    const dataHora = textField(form, "ocorrida_em");
    const fields = {
      titulo: textField(form, "titulo"),
      local: textField(form, "local"),
      descricao: textField(form, "descricao"),
      ocorrida_em: dataHora + ":00+01:00",
      alunos: envolvidos.map(({ aluno_id, turma_id_na_ocorrencia }) => ({
        aluno_id,
        turma_id_na_ocorrencia,
      })),
    };
    if (
      !fields.titulo ||
      !fields.local ||
      !fields.descricao ||
      !dataHora ||
      Number.isNaN(Date.parse(fields.ocorrida_em))
    ) {
      return "Preenche o título, o local, a data e hora e a descrição da ocorrência.";
    }
    try {
      await api(ocorrencia ? "/ocorrencias/" + ocorrencia.id : "/ocorrencias", {
        method: ocorrencia ? "PUT" : "POST",
        body: fields,
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 409)
        return "Mantém os alunos com medidas registadas e confirma as turmas seleccionadas.";
      throw error;
    }
    onSaved();
  }

  return (
    <FormModal
      title={ocorrencia ? "Editar ocorrência" : "Nova ocorrência"}
      description="Descreve o que aconteceu e associa os alunos envolvidos, se aplicável."
      onClose={onClose}
      onSave={save}
    >
      <Field id="ocorrencia-titulo" label="Título">
        <Input
          id="ocorrencia-titulo"
          name="titulo"
          required
          maxLength={255}
          defaultValue={ocorrencia?.titulo}
          placeholder="Ex. Conflito no intervalo"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="ocorrencia-data" label="Data e hora em Luanda">
          <Input
            id="ocorrencia-data"
            type="datetime-local"
            name="ocorrida_em"
            required
            defaultValue={ocorrencia && localDateTime(ocorrencia.ocorrida_em)}
          />
        </Field>
        <Field id="ocorrencia-local" label="Local">
          <Input
            id="ocorrencia-local"
            name="local"
            required
            maxLength={255}
            defaultValue={ocorrencia?.local}
            placeholder="Ex. Pátio central"
          />
        </Field>
      </div>
      <Field id="ocorrencia-descricao" label="Descrição">
        <Textarea
          id="ocorrencia-descricao"
          name="descricao"
          required
          defaultValue={ocorrencia?.descricao}
        />
      </Field>
      <fieldset className="grid min-w-0 gap-3">
        <legend className="mb-2 text-sm font-medium">Alunos envolvidos (opcional)</legend>
        <SearchField
          label="Pesquisar aluno para associar"
          value={query}
          onChange={(value) => {
            setQuery(value);
            setPage(1);
          }}
        />
        <p className="text-xs text-muted-foreground" role="status">
          {envolvidos.length} seleccionado(s). Indica a turma à data do facto.
        </p>
        <ApiStatus request={alunos} />
        <div className="max-h-52 divide-y overflow-y-auto rounded-md border">
          {options.size
            ? [...options.values()].map((aluno) => {
                const selected = envolvidos.find((item) => item.aluno_id === aluno.id);
                const locked = protectedIds.has(aluno.id);
                const turma = aluno.turma ?? turmas.find((item) => item.id === aluno.turma_id);
                return (
                  <div className="px-3 py-2.5" key={aluno.id}>
                    <label className="flex min-h-8 items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        className="size-5 shrink-0 accent-primary"
                        checked={Boolean(selected)}
                        disabled={locked}
                        onChange={(event) => toggle(aluno, event.target.checked)}
                      />
                      <span className="min-w-0">
                        <span className="block font-medium">{aluno.nome}</span>
                        <span className="block text-xs text-muted-foreground">
                          {aluno.numero_processo} · {turma?.nome}
                          {locked && " · Com medidas registadas"}
                        </span>
                      </span>
                    </label>
                    {selected && (
                      <div className="mt-2 pl-8">
                        <TurmaSelect
                          aria-label={"Turma à data do facto de " + aluno.nome}
                          turmas={turmas}
                          placeholder="Turma à data do facto"
                          required
                          value={selected.turma_id_na_ocorrencia}
                          className="h-10 text-sm"
                          onChange={(event) =>
                            setEnvolvidos((current) =>
                              current.map((item) =>
                                item.aluno_id === aluno.id
                                  ? { ...item, turma_id_na_ocorrencia: Number(event.target.value) }
                                  : item,
                              ),
                            )
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })
            : alunos.data && (
                <p className="p-3 text-sm text-muted-foreground">
                  Nenhum aluno encontrado para esta pesquisa.
                </p>
              )}
        </div>
        {alunos.data && <PageControls meta={alunos.data.meta} onPage={setPage} label="alunos" />}
      </fieldset>
    </FormModal>
  );
}
