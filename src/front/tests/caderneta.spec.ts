import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const coordinator = { email: "antonio.joaquim@example.test", password: "demo-notebook-2026" };
const gateway = "/api/caderneta";

/** Cria uma sessão real no contexto do navegador, usando a conta de teste do AdonisJS. */
async function login(page: Page, credentials = coordinator) {
  const response = await page.request.post(gateway + "/auth/login", { data: credentials });
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).not.toHaveProperty("token");
}

/** Procura um aluno do seeder pelo número de processo, sem depender de identificadores fixos. */
async function alunoDemo(page: Page, processo: string) {
  const response = await page.request.get(gateway + "/alunos", {
    params: { numero_processo: processo },
  });
  expect(response.ok()).toBeTruthy();
  const { data } = await response.json();
  expect(data).toHaveLength(1);
  return data[0] as { id: number; nome: string; turma_id: number };
}

test("protege as telas, autentica a conta e revoga a sessão", async ({ page, browser }) => {
  await page.goto("/gestao-de-turmas");
  await expect(page).toHaveURL(/\/auth\/login\?next=/);
  await page.getByLabel("E-mail").fill(coordinator.email);
  await page.getByLabel("Palavra-passe", { exact: true }).fill("incorrecta");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("incorrecto");
  await page.getByLabel("Palavra-passe", { exact: true }).fill(coordinator.password);
  await page.getByRole("button", { name: "Mostrar palavra-passe" }).click();
  await expect(page.getByLabel("Palavra-passe", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Gestão de turmas" })).toBeVisible();

  const cookie = (await page.context().cookies()).find((item) => item.name === "lukaya_sessao");
  expect(cookie?.httpOnly).toBe(true);
  expect(await page.evaluate(() => document.cookie)).not.toContain("lukaya_sessao");
  const outraOrigem = await page.request.post(gateway + "/auth/logout", {
    headers: { Origin: "https://fora.example.test" },
  });
  expect(outraOrigem.status()).toBe(403);

  await page.getByRole("button", { name: "Terminar sessão" }).click();
  await expect(page.getByRole("heading", { name: "Iniciar sessão" })).toBeVisible();
  const revoked = await browser.newContext();
  try {
    await revoked.addCookies([cookie!]);
    const response = await revoked.request.get(new URL(gateway + "/auth/me", page.url()).href);
    expect(response.status()).toBe(401);
  } finally {
    await revoked.close();
  }
});

test("a conta de administrador consulta o perfil e recebe 403 nos módulos académicos", async ({
  page,
}) => {
  await login(page, { ...coordinator, email: "admin@example.test" });
  await page.goto("/gestao-de-alunos");
  await expect(page.getByRole("heading", { name: "A minha conta" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Alunos", exact: true })).toHaveCount(0);
  expect((await page.request.get(gateway + "/alunos")).status()).toBe(403);
});

test("regista e actualiza turmas e alunos, pesquisa pelo processo e recusa duplicados", async ({
  page,
}) => {
  const code = "E2E-" + randomUUID().slice(0, 8);
  const group = "Turma " + code;
  const student = "Aluna " + code;
  await login(page);
  await page.goto("/gestao-de-turmas");
  await page.getByRole("button", { name: "Nova turma" }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("Nome da turma").fill(group);
  await modal.getByLabel("Código único").fill("TUR-10A");
  await modal.getByLabel("Ano lectivo").fill("2026/2027");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(modal.getByRole("alert")).toContainText("Já existe uma turma");
  await modal.getByLabel("Código único").fill(code);
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Turma cadastrada.")).toBeVisible();
  await page.getByRole("button", { name: "Editar turma " + group }).click();
  await modal.getByLabel("Nome da turma").fill(group + " Manhã");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("link", { name: "Ver alunos da turma " + group + " Manhã" }).click();
  await expect(page.getByText("Nenhum aluno encontrado")).toBeVisible();
  await page.getByRole("button", { name: "Novo aluno" }).click();
  await modal.getByLabel("Nome completo").fill(student);
  await modal.getByLabel("Número de processo").fill("ALU-2026-001");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(modal.getByRole("alert")).toContainText("já pertence a outro aluno");
  await modal.getByLabel("Número de processo").fill(code);
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Aluno cadastrado.")).toBeVisible();
  await page.getByRole("searchbox").fill(code);
  await page.getByRole("link", { name: "Abrir ficha de " + student }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: student })).toBeVisible();
  await expect(page.getByText(group + " Manhã")).toBeVisible();
  await page.getByRole("button", { name: "Editar aluno" }).click();
  await modal.getByLabel("Nome completo").fill(student + " Actualizada");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByRole("heading", { name: student + " Actualizada" })).toBeVisible();
});

test("regista ocorrências e medidas e conserva a turma histórica após uma transferência", async ({
  page,
}) => {
  const code = "E2E-" + randomUUID().slice(0, 8);
  const title = "Ocorrência " + code;
  await login(page);
  const firstGroup = (await alunoDemo(page, "ALU-2026-001")).turma_id;
  const other = await alunoDemo(page, "ALU-2026-006");
  const first = await page.request.post(gateway + "/alunos", {
    data: { nome: "Aluno " + code, numero_processo: code, turma_id: firstGroup },
  });
  expect(first.status()).toBe(201);
  const firstId = (await first.json()).id;
  await page.goto("/painel");
  await page.getByRole("link", { name: "Nova ocorrência" }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("Título").fill(title);
  await modal.getByLabel("Data e hora em Luanda").fill("2026-12-12T09:10");
  await modal.getByLabel("Local").fill("Pátio");
  await modal.getByLabel("Descrição", { exact: true }).fill("Relato fictício.");
  await modal.getByRole("searchbox").fill(code);
  await modal.getByRole("checkbox", { name: new RegExp(code) }).check();
  await modal.getByRole("searchbox").fill("ALU-2026-006");
  await modal.getByRole("checkbox", { name: /ALU-2026-006/ }).check();
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("searchbox").fill(title);
  await page.getByRole("link", { name: "Consultar ocorrência " + title }).click();
  await expect(page.getByText("Relato fictício.")).toBeVisible();
  await expect(page.getByText("António Manuel Joaquim", { exact: true }).last()).toBeVisible();
  await page.getByRole("link", { name: "Ver medidas (0)" }).click();

  await page.getByRole("button", { name: "Nova medida" }).click();
  await expect(modal.getByLabel("Aluno envolvido").locator("option")).toHaveCount(3);
  await modal.getByLabel("Aluno envolvido").selectOption(String(firstId));
  await modal.getByLabel("Data da decisão").fill("2026-12-13");
  await modal.getByLabel("Descrição da medida").fill("Conversa individual " + code);
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Medida registada.")).toBeVisible();
  await page.getByRole("button", { name: /Editar medida/ }).click();
  await expect(modal.getByLabel("Data da decisão")).toHaveValue("2026-12-13");
  const updated = "Conversa revista " + code;
  await modal.getByLabel("Descrição da medida").fill(updated);
  await modal.getByRole("button", { name: "Guardar" }).click();

  await page.getByRole("link", { name: "Ver ocorrência", exact: true }).click();
  await page.getByRole("button", { name: "Editar ocorrência" }).click();
  await expect(modal.getByRole("checkbox", { name: new RegExp(code) })).toBeDisabled();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: new RegExp(other.nome) }).click();
  await expect(page.getByText("Sem medidas para este aluno nesta ocorrência.").first()).toBeVisible();
  await expect(page.getByText(updated, { exact: true }).filter({ visible: true })).toHaveCount(0);
  const transfer = await page.request.put(gateway + "/alunos/" + firstId, {
    data: { nome: "Aluno " + code, numero_processo: code, turma_id: other.turma_id },
  });
  expect(transfer.ok()).toBeTruthy();
  await page.goto("/historico-do-aluno?aluno=" + firstId);
  await expect(page.getByText(updated, { exact: true })).toBeVisible();
  await expect(page.getByText(/Turma actual 10.ª B/)).toBeVisible();
  await expect(page.getByText(/Turma à data do facto 10.ª A/)).toBeVisible();
});

test("navega por teclado no menu móvel e mantém as páginas dentro do ecrã", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await login(page);
  await page.goto("/painel");
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Saltar para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const menu = page.getByRole("button", { name: "Abrir menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Navegação" });
  await expect(dialog.getByRole("link", { name: "Visão geral" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  const routes = [
    ["Turmas", "Gestão de turmas"],
    ["Alunos", "Gestão de alunos"],
    ["Ocorrências", "Ocorrências escolares"],
    ["Medidas", "Registo de medidas"],
    ["Histórico do aluno", "Histórico do aluno"],
  ];
  for (const [link, title] of routes) {
    await menu.click();
    await dialog.getByRole("link", { name: link, exact: true }).click();
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});

test("verifica as regras de acessibilidade com axe nas telas integradas", async ({ page }) => {
  await login(page);
  const first = await alunoDemo(page, "ALU-2026-001");
  const paths = [
    "/auth/login",
    "/auth/signup",
    "/",
    "/painel",
    "/gestao-de-turmas",
    "/gestao-de-alunos",
    "/gestao-de-ocorrencias-escolares",
    "/registo-de-medidas",
    "/historico-do-aluno?aluno=" + first.id,
  ];
  for (const path of paths) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "A carregar" })).toHaveCount(0);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(
      result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((item) => item.target) })),
      path,
    ).toEqual([]);
  }
  await page.goto("/gestao-de-ocorrencias-escolares?nova=1");
  await expect(page.getByRole("dialog")).toBeVisible();
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(result.violations.map(({ id }) => id)).toEqual([]);
});

test("abre a página pública e permite ao coordenador convidado criar conta e entrar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Acompanha cada aluno");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole("link", { name: "Ver funcionalidades" }).click();
  await expect(page).toHaveURL(/#funcionalidades$/);
  await expect(page.getByRole("heading", { name: "O essencial da coordenação" })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Criar conta" }).first().click();
  await expect(page.getByRole("heading", { name: "Criar conta" })).toBeVisible();

  const email = "signup-" + randomUUID().slice(0, 8) + "@example.test";
  const password = "caderneta-senha-teste";
  await page.getByLabel("Nome completo").fill("Coordenadora de teste");
  await page.getByLabel("E-mail").fill(email);
  await page.getByLabel("Código de convite").fill("convite-invalido");
  await page.getByLabel("Palavra-passe", { exact: true }).fill(password);
  await page.getByLabel("Confirmar palavra-passe").fill("palavra-passe-diferente");
  await page.getByRole("button", { name: "Criar conta" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("não coincidem");
  await page.getByLabel("Confirmar palavra-passe").fill(password);
  await page.getByRole("button", { name: "Criar conta" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Código de convite inválido");
  await page
    .getByLabel("Código de convite")
    .fill(process.env.TEST_SIGNUP_CODE || "lukaya-e2e-convite-ficticio-2026");
  await page.getByRole("button", { name: "Criar conta" }).click();
  await expect(page.getByRole("heading", { name: "Conta criada" })).toBeVisible();

  await page.getByRole("link", { name: "Iniciar sessão" }).click();
  await page.getByLabel("E-mail").fill(email);
  await page.getByLabel("Palavra-passe", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/painel$/);
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
});
