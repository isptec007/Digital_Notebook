# Lukaya — Caderneta Digital

Interface do coordenador de turno em Next.js, Tailwind CSS e shadcn/ui. Inclui login, visão geral, turmas, alunos, ocorrências, medidas e histórico individual.

## Executar

A partir de `src/front`, com Node.js 22.12 ou superior e pnpm 12.16.1:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Abre `http://localhost:3000` para ver a página pública. Usa uma conta do backend ou cria uma conta de coordenador com um convite. A visão geral fica em `/painel`. O servidor do frontend usa `API_BACKEND_URL` para comunicar com o AdonisJS. Por omissão, usa `http://127.0.0.1:3333`. [Configuração com Docker e contas de teste](../../docs/implementacao/integracao-frontend-api.md)

## Organização

- `app/` contém as rotas, os formulários e as listas.
- `components/ui/` contém os componentes shadcn/ui. `components/caderneta/` contém os elementos partilhados da aplicação.
- `lib/api.ts` centraliza os pedidos do navegador e `lib/contratos.ts` define os formatos da API. `app/api/caderneta/` encaminha os pedidos e mantém o cookie de sessão.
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

Os testes Playwright usam uma instância AdonisJS com PostgreSQL dedicado e incluem verificações de acessibilidade com axe. [Preparar o ambiente de teste](../../docs/implementacao/integracao-frontend-api.md#testes-de-integração)
