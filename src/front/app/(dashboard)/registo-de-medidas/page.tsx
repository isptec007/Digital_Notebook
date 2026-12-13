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
  Empty,
  Feedback,
  Field,
  FormModal,
  IconTile,
  PageHeading,
  Panel,
  PanelHeading,
  textField,
} from "@/components/caderneta/ui";
import { formatDate, nextId, recent, updateCaderneta, useCaderneta } from "@/lib/caderneta";
import type { Medida } from "@/lib/demo-data";
import { routes } from "@/lib/routes";

/** Regista e consulta decisões individuais para os alunos de uma ocorrência. */
export default function Medidas() {
  const { ocorrencias, alunos, medidas } = useCaderneta();
  const params = useSearchParams();
  const router = useRouter();
  const [editing, setEditing] = useState<Medida | "nova" | null>(null);
  const [message, setMessage] = useState("");
  const list = recent(ocorrencias);
  const selection = params.get("ocorrencia") ?? String(list[0]?.id ?? "");
  const ocorrencia = list.find((item) => String(item.id) === selection);
  const involved = alunos.filter((aluno) =>
    ocorrencia?.alunos.some((item) => item.aluno_id === aluno.id),
  );
  const listMedidas = medidas
    .filter((item) => item.ocorrencia_id === ocorrencia?.id)
    .toSorted(
      (first, second) => second.data_decisao.localeCompare(first.data_decisao) || second.id - first.id,
    );
  const medida = editing && editing !== "nova" ? editing : null;

  /** Grava a descrição e a data, mantendo o aluno da decisão original nas edições. */
  function save(data: FormData) {
    if (!ocorrencia) return "Selecciona uma ocorrência existente.";
    const alunoId = medida?.aluno_id ?? Number(data.get("aluno_id"));
    const fields = {
      descricao: textField(data, "descricao"),
      data_decisao: textField(data, "data_decisao"),
    };
    if (!involved.some((aluno) => aluno.id === alunoId))
      return "Selecciona um aluno envolvido na ocorrência.";
    if (!fields.descricao || !fields.data_decisao)
      return "Preenche a data da decisão e a descrição da medida.";
    updateCaderneta((current) => ({
      ...current,
      medidas: medida
        ? current.medidas.map((item) => (item.id === medida.id ? { ...item, ...fields } : item))
        : [
            ...current.medidas,
            { id: nextId(current.medidas), ocorrencia_id: ocorrencia.id, aluno_id: alunoId, ...fields },
          ],
    }));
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
                {list.map((item) => (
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
      </Panel>

      <Panel>
        <PanelHeading title="Medidas registadas" description={ocorrencia?.titulo} />
        {listMedidas.length ? (
          <ul className="divide-y border-t">
            {listMedidas.map((item) => (
              <li className="flex items-start gap-3 px-5 py-4 sm:px-6" key={item.id}>
                <span className="hidden sm:block">
                  <IconTile icon={ClipboardCheck} accent />
                </span>
                <div className="min-w-0 grow">
                  <p className="text-sm font-semibold">
                    {alunos.find((aluno) => aluno.id === item.aluno_id)?.nome}
                  </p>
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

      {editing && (
        <FormModal
          title={medida ? "Editar medida" : "Nova medida"}
          description="Regista a decisão e a data em que foi tomada."
          onClose={() => setEditing(null)}
          onSave={save}
        >
          {medida ? (
            <p className="rounded-md bg-muted p-3 text-sm">
              <strong>Aluno</strong> · {alunos.find((item) => item.id === medida.aluno_id)?.nome}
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
              defaultValue={medida?.data_decisao}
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
