export interface Question {
  id: string;
  level: 1 | 2 | 3;
  statement: string;
  answer: boolean;
  explanation: string;
}

export const questions: Question[] = [
  // ── Nível 1 — Iniciante ──────────────────────────────────────────────────
  {
    id: "l1-q01",
    level: 1,
    statement:
      "Claude Code é uma ferramenta de linha de comando (CLI) desenvolvida pela Anthropic para auxiliar desenvolvedores diretamente no terminal.",
    answer: true,
    explanation:
      "Correto! Claude Code é uma CLI oficial da Anthropic que roda direto no seu terminal, trazendo a inteligência do Claude para o fluxo de trabalho de desenvolvimento.",
  },
  {
    id: "l1-q02",
    level: 1,
    statement: "Claude Code substitui completamente um IDE como VS Code ou JetBrains.",
    answer: false,
    explanation:
      "Falso. Claude Code é um assistente que complementa seu IDE — ele pode ler e editar arquivos, mas não substitui as funcionalidades completas de um ambiente de desenvolvimento integrado.",
  },
  {
    id: "l1-q03",
    level: 1,
    statement:
      "Claude Code pode ler, editar e criar arquivos diretamente no sistema de arquivos do desenvolvedor.",
    answer: true,
    explanation:
      "Verdadeiro! Com as permissões adequadas, o Claude Code acessa o sistema de arquivos local para ler, modificar e criar arquivos dentro do projeto.",
  },
  {
    id: "l1-q04",
    level: 1,
    statement: "Para usar o Claude Code, é obrigatório ter uma conta paga na Anthropic.",
    answer: false,
    explanation:
      "Falso. Claude Code pode ser usado com contas gratuitas do Claude.ai ou com uma API key da Anthropic. Há planos gratuitos disponíveis para começar.",
  },
  {
    id: "l1-q05",
    level: 1,
    statement:
      "Claude Code consegue entender o contexto de um repositório inteiro ao ser executado em um projeto.",
    answer: true,
    explanation:
      "Verdadeiro! O Claude Code lê a estrutura do projeto, arquivos de configuração e código-fonte para construir contexto e oferecer respostas relevantes ao seu codebase específico.",
  },
  {
    id: "l1-q06",
    level: 1,
    statement: "Claude Code só funciona em projetos JavaScript/TypeScript.",
    answer: false,
    explanation:
      "Falso. Claude Code é agnóstico de linguagem — funciona com Python, Go, Rust, Java, C++, Ruby, e qualquer outra linguagem de programação.",
  },
  {
    id: "l1-q07",
    level: 1,
    statement:
      "Claude Code pode executar comandos de shell como `npm install` ou `git commit` em nome do usuário.",
    answer: true,
    explanation:
      "Verdadeiro! O Claude Code tem a capacidade de rodar comandos de terminal, mediante confirmação do usuário, para instalar dependências, commitar código, rodar testes e muito mais.",
  },
  {
    id: "l1-q08",
    level: 1,
    statement:
      "Claude Code armazena permanentemente todo o código do usuário nos servidores da Anthropic.",
    answer: false,
    explanation:
      "Falso. O código é enviado à API apenas durante a sessão para processamento. A Anthropic não armazena permanentemente o seu código — consulte a política de privacidade para detalhes.",
  },
  {
    id: "l1-q09",
    level: 1,
    statement:
      "É possível usar o Claude Code diretamente pelo terminal sem abrir nenhuma interface gráfica.",
    answer: true,
    explanation:
      "Verdadeiro! Claude Code foi projetado para funcionar 100% no terminal, sem necessidade de GUI. Basta instalar via npm e rodar o comando `claude`.",
  },
  {
    id: "l1-q10",
    level: 1,
    statement: "Claude Code é uma extensão que só funciona dentro do VS Code.",
    answer: false,
    explanation:
      "Falso. Claude Code é uma CLI independente que roda em qualquer terminal. Existem extensões para VS Code e JetBrains, mas são opcionais — o núcleo é o CLI.",
  },

  // ── Nível 2 — Intermediário ──────────────────────────────────────────────
  {
    id: "l2-q01",
    level: 2,
    statement:
      "O comando `/clear` no Claude Code limpa o histórico da conversa atual sem encerrar a sessão.",
    answer: true,
    explanation:
      "Verdadeiro! `/clear` reseta o contexto da conversa, liberando tokens e permitindo começar uma nova conversa sem fechar e reabrir o Claude Code.",
  },
  {
    id: "l2-q02",
    level: 2,
    statement:
      "O arquivo `CLAUDE.md` é gerado automaticamente pelo Claude Code e não pode ser editado pelo usuário.",
    answer: false,
    explanation:
      "Falso. O `CLAUDE.md` é um arquivo que o desenvolvedor cria e mantém manualmente na raiz do projeto. O Claude Code lê esse arquivo para receber instruções persistentes sobre o projeto.",
  },
  {
    id: "l2-q03",
    level: 2,
    statement:
      "Claude Code suporta integração com IDEs como VS Code e JetBrains por meio de extensões oficiais.",
    answer: true,
    explanation:
      "Verdadeiro! A Anthropic disponibiliza extensões oficiais para VS Code e JetBrains que permitem usar o Claude Code diretamente dentro do IDE, com acesso ao contexto do editor.",
  },
  {
    id: "l2-q04",
    level: 2,
    statement:
      "É possível passar instruções persistentes ao Claude Code criando um arquivo `CLAUDE.md` na raiz do projeto.",
    answer: true,
    explanation:
      "Verdadeiro! O `CLAUDE.md` é lido automaticamente em cada sessão e serve para documentar convenções do projeto, comandos úteis e instruções que o Claude deve sempre seguir.",
  },
  {
    id: "l2-q05",
    level: 2,
    statement: "O Claude Code não consegue rodar testes automatizados, apenas editar código.",
    answer: false,
    explanation:
      "Falso. O Claude Code pode executar qualquer comando de shell, incluindo rodar suítes de testes como `pytest`, `jest`, `go test` e verificar os resultados para iterar na solução.",
  },
  {
    id: "l2-q06",
    level: 2,
    statement:
      "No modo interativo, o Claude Code mantém contexto da conversa entre diferentes perguntas da mesma sessão.",
    answer: true,
    explanation:
      "Verdadeiro! Em modo interativo, o Claude Code acumula contexto ao longo da sessão — ele lembra de arquivos que leu, decisões tomadas e código gerado anteriormente na mesma conversa.",
  },
  {
    id: "l2-q07",
    level: 2,
    statement: "O flag `--print` no Claude Code abre uma interface visual no navegador.",
    answer: false,
    explanation:
      "Falso. O flag `--print` (ou `-p`) faz o Claude Code rodar em modo não-interativo e imprimir a resposta no stdout, sem abrir nenhuma interface visual. É útil para scripts e automações.",
  },
  {
    id: "l2-q08",
    level: 2,
    statement:
      "Claude Code pode ser usado em modo não-interativo (headless) para automações em pipelines de CI/CD.",
    answer: true,
    explanation:
      "Verdadeiro! Com flags como `--print` e passando o prompt como argumento, o Claude Code pode ser integrado em pipelines de CI/CD para revisão de código, geração de changelogs, etc.",
  },
  {
    id: "l2-q09",
    level: 2,
    statement:
      "O Claude Code possui um sistema de permissões que pede confirmação antes de executar ações destrutivas.",
    answer: true,
    explanation:
      "Verdadeiro! Por padrão, o Claude Code pede aprovação antes de executar comandos de shell, modificar arquivos ou realizar ações que podem ter impacto. Esse comportamento pode ser configurado.",
  },
  {
    id: "l2-q10",
    level: 2,
    statement: "Não é possível usar o Claude Code em sistemas operacionais Windows.",
    answer: false,
    explanation:
      "Falso. Claude Code funciona no Windows — via terminal nativo (PowerShell, CMD), WSL ou via extensão no VS Code. É totalmente multiplataforma.",
  },

  // ── Nível 3 — Avançado ───────────────────────────────────────────────────
  {
    id: "l3-q01",
    level: 3,
    statement:
      "Hooks no Claude Code permitem executar scripts customizados em resposta a eventos como antes ou depois de uma tool call.",
    answer: true,
    explanation:
      "Verdadeiro! Os hooks do Claude Code (PreToolUse, PostToolUse, etc.) são scripts shell configurados no `settings.json` que executam automaticamente em resposta a eventos do agente.",
  },
  {
    id: "l3-q02",
    level: 3,
    statement:
      "MCP (Model Context Protocol) é um protocolo proprietário exclusivo do Claude Code que não pode ser usado em outros LLMs.",
    answer: false,
    explanation:
      "Falso. MCP é um protocolo aberto criado pela Anthropic, mas adotado pela indústria — outros LLMs e ferramentas já suportam MCP, tornando-o um padrão emergente para integração de contexto.",
  },
  {
    id: "l3-q03",
    level: 3,
    statement:
      "É possível configurar servidores MCP no Claude Code via arquivo `settings.json` para estender as capacidades do agente.",
    answer: true,
    explanation:
      "Verdadeiro! No `settings.json`, você define servidores MCP que expõem ferramentas extras ao Claude Code — como acesso a bancos de dados, APIs externas, sistemas de busca, etc.",
  },
  {
    id: "l3-q04",
    level: 3,
    statement:
      "O Claude Code Agent SDK permite criar agentes customizados que delegam subtarefas a outros agentes de forma orquestrada.",
    answer: true,
    explanation:
      "Verdadeiro! O SDK de agentes permite construir sistemas multi-agente onde um orquestrador delega tarefas especializadas a subagentes, possibilitando fluxos complexos de automação.",
  },
  {
    id: "l3-q05",
    level: 3,
    statement:
      "O arquivo `settings.json` do Claude Code fica sempre em `~/.claude/settings.json` e não pode ser sobrescrito por configurações de projeto.",
    answer: false,
    explanation:
      "Falso. O Claude Code suporta múltiplos níveis de configuração: global (`~/.claude/settings.json`), de projeto (`.claude/settings.json`) e local (`.claude/settings.local.json`). Configurações de projeto sobrescrevem as globais.",
  },
  {
    id: "l3-q06",
    level: 3,
    statement:
      "O parâmetro `--allowedTools` pode ser usado para restringir quais ferramentas o Claude Code pode utilizar em uma execução.",
    answer: true,
    explanation:
      "Verdadeiro! Com `--allowedTools`, você define uma lista explícita de ferramentas permitidas, limitando o que o agente pode fazer — útil para automações em ambientes controlados.",
  },
  {
    id: "l3-q07",
    level: 3,
    statement:
      "Hooks do tipo `PostToolUse` são executados antes da ferramenta ser chamada para validar a ação.",
    answer: false,
    explanation:
      "Falso. `PostToolUse` executa APÓS a ferramenta ser chamada. Para interceptar antes da execução, use `PreToolUse`, que pode inclusive bloquear a ação se o script retornar um código de saída específico.",
  },
  {
    id: "l3-q08",
    level: 3,
    statement:
      "Claude Code suporta prompt caching da API da Anthropic para reduzir latência e custo em conversas longas.",
    answer: true,
    explanation:
      "Verdadeiro! O Claude Code utiliza o recurso de prompt caching da API da Anthropic, que armazena partes do contexto em cache entre chamadas, reduzindo custo e latência em sessões longas.",
  },
  {
    id: "l3-q09",
    level: 3,
    statement:
      "É possível usar variáveis de ambiente como `ANTHROPIC_API_KEY` para autenticar o Claude Code sem configurações adicionais.",
    answer: true,
    explanation:
      "Verdadeiro! Definir `ANTHROPIC_API_KEY` no ambiente é suficiente para autenticar o Claude Code com a API. É a forma recomendada para uso em servidores e pipelines de CI/CD.",
  },
  {
    id: "l3-q10",
    level: 3,
    statement:
      "O Claude Code não tem acesso a ferramentas de busca na web por padrão — esse comportamento não pode ser adicionado via MCP.",
    answer: false,
    explanation:
      "Falso. Embora busca web não seja nativa, ela pode ser adicionada facilmente via servidores MCP — como o MCP do Brave Search ou outros — estendendo as capacidades do Claude Code.",
  },
];
