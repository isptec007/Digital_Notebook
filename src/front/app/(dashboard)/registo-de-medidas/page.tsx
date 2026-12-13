"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ClipboardCheck, Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  ApiStatus,
  Empty,
  Feedback,
  Field,
  FormModal,
  IconTile,
  PageControls,
  PageHeading,
  Panel,
  PanelHeading,
  SearchField,
  textField,
} from "@/components/caderneta/ui";
import { formatDate } from "@/lib/formatacao";
import { api, queryPath, useApi, usePesquisa, validId } from "@/lib/api";
import type { MedidaListada, OcorrenciaDetalhe, OcorrenciaListada, Pagina } from "@/lib/contratos";
import { routes } from "@/lib/routes";

/** Regista e consulta decisões individuais para os alunos de uma ocorrência. */
export default function Medidas() {
  const params = useSearchParams();
  const router = useRouter();
  const [editing, setEditing] = useState<MedidaListada | "nova" | null>(null);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const search = usePesquisa(query);
  const lista = useApi<Pagina<OcorrenciaListada>>(
    queryPath("/ocorrencias", { pesquisa: search, pagina: page }),
  );
  const options = lista.data?.data ?? [];
  const selection = params.get("ocorrencia");
  const path = validId(selection) ? "/ocorrencias/" + selection : null;
  const detalhe = useApi<OcorrenciaDetalhe>(path);
  const ocorrencia = detalhe.data;
  const involved = ocorrencia?.envolvidos.map((item) => item.aluno) ?? [];
  const medidas = useApi<MedidaListada[]>(path && path + "/medidas");
  const listMedidas = medidas.data ?? [];
  const selectedOption =
    ocorrencia && !options.some((item) => item.id === ocorrencia.id) ? ocorrencia : null;
  const medida = editing && editing !== "nova" ? editing : null;

  /** Grava a descrição e a data, mantendo o aluno da decisão original nas edições. */
  async function save(data: FormData) {
    if (!ocorrencia) return "Selecciona uma ocorrência existente.";
    const alunoId = medida?.envolvimento.aluno_id ?? Number(data.get("aluno_id"));
    const fields = {
      descricao: textField(data, "descricao"),
      data_decisao: textField(data, "data_decisao"),
    };
    if (!involved.some((aluno) => aluno.id === alunoId))
      return "Selecciona um aluno envolvido na ocorrência.";
    if (!fields.descricao || !fields.data_decisao)
      return "Preenche a data da decisão e a descrição da medida.";
    const base = "/ocorrencias/" + ocorrencia.id + "/medidas";
    await api(medida ? base + "/" + medida.id : base, {
      method: medida ? "PUT" : "POST",
      body: medida ? fields : { ...fields, aluno_id: alunoId },
    });
    medidas.reload();
    setMessage(medida ? "Medida actualizada." : "Medida registada.");
  }

  return (
    <>
      <PageHeading
        title="Registo de medidas"
        description="Consulta e regista as decisões aplicadas individualmente aos alunos envolvidos numa ocorrência."
        action={
          <Button
            size="lg"
            disabled={!involved.length}
            onClick={() => {
              setMessage("");
              setEditing("nova");
            }}
          >
            <Plus aria-hidden="true" /> Nova medida
          </Button>
        }
      />
      <Feedback message={message} />
      <Panel>
        <PanelHeading title="Ocorrência" />
        <div className="max-w-lg px-5 pb-3 sm:px-6">
          <SearchField
            label="Pesquisar ocorrência pelo título"
            value={query}
            onChange={(value) => {
              setQuery(value);
              setPage(1);
            }}
          />
        </div>
        <div className="flex flex-wrap items-end gap-3 px-5 pb-5 sm:px-6">
          <div className="min-w-0 grow lg:max-w-md">
            <Field id="medida-ocorrencia" label="Seleccionar ocorrência">
              <NativeSelect
                id="medida-ocorrencia"
                value={ocorrencia?.id ?? ""}
                onChange={(event) => {
                  setMessage("");
                  router.replace(routes.medidas + "?ocorrencia=" + event.target.value, {
                    scroll: false,
                  });
                }}
              >
                <NativeSelectOption value="" disabled>
                  Selecciona uma ocorrência
                </NativeSelectOption>
                {selectedOption && (
                  <NativeSelectOption value={selectedOption.id}>
                    {selectedOption.titulo}
                  </NativeSelectOption>
                )}
                {options.map((item) => (
                  <NativeSelectOption key={item.id} value={item.id}>
                    {item.titulo}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
          </div>
          {ocorrencia && (
            <Button asChild variant="outline" className="h-12">
              <Link href={routes.ocorrencias + "?id=" + ocorrencia.id}>
                Ver ocorrência <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
        <ApiStatus request={lista} />
        {lista.data && <PageControls meta={lista.data.meta} onPage={setPage} label="ocorrências" />}
      </Panel>

      <Panel>
        <PanelHeading title="Medidas registadas" description={ocorrencia?.titulo} />
        {detalhe.loading || detalhe.error ? (
          <ApiStatus request={detalhe} />
        ) : medidas.loading || medidas.error ? (
          <ApiStatus request={medidas} />
        ) : listMedidas.length ? (
          <ul className="divide-y border-t">
            {listMedidas.map((item) => (
              <li className="flex items-start gap-3 px-5 py-4 sm:px-6" key={item.id}>
                <span className="hidden sm:block">
                  <IconTile icon={ClipboardCheck} accent />
                </span>
                <div className="min-w-0 grow">
                  <p className="text-sm font-semibold">{item.envolvimento.aluno.nome}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Decisão de {formatDate(item.data_decisao)}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap">
                    {item.descricao}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  title="Editar medida"
                  aria-label={"Editar medida " + item.id}
                  onClick={() => {
                    setMessage("");
                    setEditing(item);
                  }}
                >
                  <Pencil aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty
            icon={ClipboardCheck}
            title="Nenhuma medida registada"
            description={
              !ocorrencia
                ? "Selecciona uma ocorrência para consultar as suas medidas."
                : involved.length
                  ? "Usa Nova medida para registar a primeira decisão."
                  : "Associa alunos à ocorrência antes de registar uma medida."
            }
          />
        )}
      </Panel>

      {editing && ocorrencia && (
        <FormModal
          title={medida ? "Editar medida" : "Nova medida"}
          description="Regista a decisão e a data em que foi tomada."
          onClose={() => setEditing(null)}
          onSave={save}
        >
          {medida ? (
            <p className="rounded-md bg-muted p-3 text-sm">
              <strong>Aluno</strong> · {medida.envolvimento.aluno.nome}
            </p>
          ) : (
            <Field id="medida-aluno" label="Aluno envolvido">
              <NativeSelect id="medida-aluno" name="aluno_id" required defaultValue="">
                <NativeSelectOption value="" disabled>
                  Seleccionar aluno
                </NativeSelectOption>
                {involved.map((aluno) => (
                  <NativeSelectOption key={aluno.id} value={aluno.id}>
                    {aluno.nome} · {aluno.numero_processo}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
          )}
          <Field id="medida-data" label="Data da decisão">
            <Input
              type="date"
              id="medida-data"
              name="data_decisao"
              required
              defaultValue={medida?.data_decisao.slice(0, 10)}
            />
          </Field>
          <Field id="medida-descricao" label="Descrição da medida">
            <Textarea id="medida-descricao" name="descricao" required defaultValue={medida?.descricao} />
          </Field>
        </FormModal>
      )}
    </>
  );
}
