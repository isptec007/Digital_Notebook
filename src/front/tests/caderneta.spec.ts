import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("entra com a conta fictícia, apresenta erro e termina sessão", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByLabel("E-mail").fill("incorrecto@example.test");
  await page.getByLabel("Palavra-passe", { exact: true }).fill("incorrecta");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("incorrecto");
  await page.getByRole("button", { name: "Preencher conta de demonstração" }).click();
  await page.getByRole("button", { name: "Mostrar palavra-passe" }).click();
  await expect(page.getByLabel("Palavra-passe", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
  await page.getByRole("button", { name: "Terminar sessão" }).click();
  await expect(page.getByRole("heading", { name: "Iniciar sessão" })).toBeVisible();
  await page.goto("/gestao-de-turmas");
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test("gere turmas e alunos, valida duplicados e conserva a turma histórica", async ({ page }) => {
  await page.goto("/gestao-de-turmas");
  await page.getByRole("button", { name: "Nova turma" }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("Nome da turma").fill("10.ª C");
  await modal.getByLabel("Código único").fill("10A");
  await modal.getByLabel("Ano lectivo").fill("2026/2027");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(modal.getByRole("alert")).toContainText("Já existe uma turma");
  await modal.getByLabel("Código único").fill("10C");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Turma cadastrada.")).toBeVisible();
  await page.getByRole("button", { name: "Editar turma 10.ª C" }).click();
  await modal.getByLabel("Nome da turma").fill("10.ª C – Manhã");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("link", { name: "Ver alunos da turma 10.ª C – Manhã" }).click();
  await expect(page.getByText("Nenhum aluno encontrado")).toBeVisible();
  await page.getByRole("button", { name: "Novo aluno" }).click();
  await modal.getByLabel("Nome completo").fill("Aluna Fictícia");
  await modal.getByLabel("Número de processo").fill("P-2026-001");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(modal.getByRole("alert")).toContainText("já pertence a outro aluno");
  await modal.getByLabel("Número de processo").fill("P-TESTE");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("searchbox").fill("P-TESTE");
  await page.getByRole("link", { name: "Abrir ficha de Aluna Fictícia" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Aluna Fictícia" })).toBeVisible();
  await expect(page.getByText("10.ª C – Manhã")).toBeVisible();

  await page.goto("/gestao-de-alunos?id=1");
  await page.getByRole("button", { name: "Editar aluno" }).click();
  await modal.getByLabel("Turma actual").selectOption("6");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("link", { name: "Ver histórico" }).click();
  await expect(page.getByText("Turma actual 12.ª B")).toBeVisible();
  await expect(page.getByText(/Turma à data do facto 10.ª A/).first()).toBeVisible();
});

test("regista uma ocorrência com vários alunos e mostra só as medidas do aluno no histórico", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Nova ocorrência" }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("Título").fill("Ocorrência de teste");
  await modal.getByLabel("Data e hora em Luanda").fill("2026-12-12T09:10");
  await modal.getByLabel("Local").fill("Pátio");
  await modal.getByLabel("Descrição", { exact: true }).fill("Relato fictício.");
  await modal.getByRole("searchbox").fill("P-2026-001");
  await modal.getByRole("checkbox", { name: /João Manuel/ }).check();
  await modal.getByRole("searchbox").fill("Mateus");
  await modal.getByRole("checkbox", { name: /Mateus António/ }).check();
  await modal.getByRole("button", { name: "Guardar" }).click();
  await page.getByRole("link", { name: "Consultar ocorrência Ocorrência de teste" }).click();
  await expect(page.getByText("Relato fictício.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Alunos envolvidos" })).toBeVisible();
  await page.getByRole("link", { name: "Ver medidas (0)" }).click();

  await page.getByRole("button", { name: "Nova medida" }).click();
  await expect(modal.getByLabel("Aluno envolvido").locator("option")).toHaveCount(3);
  await modal.getByLabel("Aluno envolvido").selectOption("1");
  await modal.getByLabel("Data da decisão").fill("2026-12-13");
  await modal.getByLabel("Descrição da medida").fill("Conversa individual de acompanhamento.");
  await modal.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Medida registada.")).toBeVisible();
  await page.getByRole("button", { name: /Editar medida/ }).click();
  await modal.getByLabel("Descrição da medida").fill("Conversa de acompanhamento actualizada.");
  await modal.getByRole("button", { name: "Guardar" }).click();

  await page.getByRole("link", { name: "Ver ocorrência", exact: true }).click();
  await page.getByRole("button", { name: "Editar ocorrência" }).click();
  await expect(modal.getByRole("checkbox", { name: /João Manuel/ })).toBeDisabled();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: /Mateus António/ }).click();
  await expect(page.getByText("Sem medidas para este aluno nesta ocorrência.")).toBeVisible();
  const updatedMeasure = page.getByText("Conversa de acompanhamento actualizada.", { exact: true }).filter({ visible: true });
  await expect(updatedMeasure).toHaveCount(0);
  await page.getByRole("link", { name: /João Manuel P-2026-001/ }).click();
  await expect(updatedMeasure).toBeVisible();
});

test("navega por teclado no menu móvel e mantém as páginas dentro do ecrã", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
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
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(360);
  }
});

test("verifica regras WCAG com axe nas telas e num formulário aberto", async ({ page }) => {
  for (const path of [
    "/auth/login",
    "/",
    "/gestao-de-turmas",
    "/gestao-de-alunos",
    "/gestao-de-ocorrencias-escolares",
    "/registo-de-medidas",
    "/historico-do-aluno?aluno=1",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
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
