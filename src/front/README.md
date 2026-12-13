# Lukaya — Caderneta Digital

Interface do coordenador de turno em Next.js, Tailwind CSS e shadcn/ui. Inclui login, visão geral, turmas, alunos, ocorrências, medidas e histórico individual.

## Executar

A partir de `src/front`, com Node.js 22.12 ou superior e pnpm 12.16.1:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Abre `http://localhost:3000` para entrar na demonstração ou `http://localhost:3000/auth/login` para experimentar o acesso. O botão **Preencher conta de demonstração** indica as credenciais fictícias. A primeira visita à área de trabalho abre a demonstração directamente. Depois de terminar sessão, o separador volta ao login.

Os registos são fictícios e as alterações persistem em `localStorage` neste navegador. Para repor a demonstração, apaga a chave `lukaya:caderneta:v1` nos dados do site. As telas seguem o contrato do backend para os campos e as regras do MVP. A autenticação é simulada nesta etapa. [Backend e contrato do MVP](../../docs/backend-mvp.md)

## Organização

- `app/` contém as rotas, os formulários e as listas.
- `components/ui/` contém os componentes shadcn/ui. `components/caderneta/` contém os elementos partilhados da aplicação.
- `lib/demo-data.ts` contém os dados fictícios. `lib/caderneta.ts` mantém o armazenamento local.
- `app/globals.css` aplica a tipografia, os raios e as superfícies do design system. A cor principal da Lukaya é `#584f84`. [Design system](../../docs/DESIGN.md)

## Usabilidade

| Heurística | Aplicação |
| --- | --- |
| Visibilidade do estado | Navegação activa, contagem de resultados e confirmação ao guardar. |
| Linguagem familiar | Termos usados pela coordenação e datas apresentadas no fuso de Luanda. |
| Controlo do utilizador | Cancelamento, Escape, regresso às listas e reposição dos filtros. |
| Consistência | Mesmos botões, campos e padrões de navegação em todos os módulos do MVP. |
| Prevenção de erros | Campos obrigatórios, rejeição de duplicados e selecção de medidas limitada aos envolvidos. |
| Reconhecimento | Campos com rótulos e alunos identificados pelo nome e número de processo. |
| Eficiência | Atalhos, filtros e ligações entre a ficha, a ocorrência e o histórico. |
| Design minimalista | Uma acção principal por tela e detalhes secundários nas páginas de consulta. |
| Recuperação de erros | Mensagens com instruções de correcção e preservação dos campos preenchidos. |
| Ajuda | Página de ajuda com os percursos principais e indicação da demonstração. |

Referência de usabilidade. [As dez heurísticas de Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Verificar

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm exec playwright install chromium
pnpm test
```

Os testes Playwright exercitam os fluxos em Chromium e incluem verificações automáticas de acessibilidade com axe.
