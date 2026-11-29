# Utilização de Inteligência Artificial

O uso de ferramentas de inteligência artificial neste projecto foi limitado ao apoio à compreensão, redacção, revisão e organização do trabalho. Nenhum resultado gerado pela IA foi aceite automaticamente: a equipa verificou o conteúdo, confirmou o estado real do repositório e fez as alterações necessárias.

## Registo de utilização

| Ferramenta | Finalidade | Parte do trabalho | Como foi utilizada | Verificação pela equipa |
|---|---|---|---|---|
| GitHub Copilot / Copilot SDK no VS Code | Apoiar a análise do repositório e a edição de documentação técnica. | README principal e README do frontend. | Foi utilizada para identificar as versões das tecnologias a partir de `package.json`, confirmar os comandos do projecto e redigir as instruções de pré-requisitos, instalação e execução local. | Foram executados `pnpm lint` e `pnpm build` no frontend; o diff e os ficheiros alterados foram revistos antes da entrega. |
| GitHub Copilot / Copilot SDK no VS Code | Documentar a utilização de IA de forma transparente. | Este ficheiro `IA.md`. | Foi utilizada para organizar as ferramentas, finalidades, partes do trabalho e formas de verificação em uma tabela clara. | Todas as informações devem ser confirmadas pelos membros da equipa e actualizadas caso surjam novas utilizações. |

## Partes do projecto apoiadas pela IA
- Identificação das tecnologias instaladas no frontend.
- Redacção das instruções de instalação e execução local do frontend.
- Redacção deste registo de utilização de IA.

## Limitações e responsabilidade

A IA não substituiu a análise da equipa, a programação manual, a validação técnica ou a tomada de decisão. As ferramentas podem gerar respostas incorrectas ou desactualizadas, pelo que o grupo confirma as informações e usa apenas resultados compatíveis com a versão real do projecto.

## Boas práticas adoptadas

- Não apresentar respostas da IA como evidências do projecto sem revisão.
- Não incluir dados pessoais, credenciais, secretos ou dados reais de alunos nos prompts.
- Comparar sugestões com a documentação oficial e com o código existente.
- Executar lint e build antes de considerar uma alteração técnica concluída.
- Actualizar este ficheiro sempre que uma ferramenta de IA passar a apoiar outra parte significativa do trabalho.
