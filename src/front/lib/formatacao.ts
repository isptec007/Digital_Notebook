/** Pesquisa texto ignorando maiúsculas e acentos. */
export function matches(query: string, ...values: string[]) {
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  return values.some((value) => normalize(value).includes(normalize(query.trim())));
}

const dataLuanda = new Intl.DateTimeFormat("pt-AO", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Africa/Luanda",
});
const horaLuanda = new Intl.DateTimeFormat("pt-AO", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Africa/Luanda",
});

/** Apresenta datas escolares no fuso horário de Luanda. */
export function formatDate(value: string, withTime = false) {
  const date = new Date(value.length === 10 ? value + "T12:00:00+01:00" : value);
  return withTime ? dataLuanda.format(date) + " · " + horaLuanda.format(date) : dataLuanda.format(date);
}

/** Converte um instante num valor para o formulário de data e hora local. */
export function localDateTime(value: string) {
  return new Date(new Date(value).getTime() + 60 * 60 * 1000).toISOString().slice(0, 16);
}
