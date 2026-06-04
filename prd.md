# PRD — Quiz Web: "Você conhece o Claude Code?"

## 1. Visão Geral

**Produto:** Aplicação web de quiz interativo e gamificado sobre Claude Code.  
**Objetivo de negócio:** Educar devs iniciantes sobre as capacidades do Claude Code de forma engajante, aumentando adoção e familiaridade com a ferramenta.  
**Idioma:** Português (PT-BR)  
**Plataforma:** Web (responsivo, mobile-first)

---

## 2. Problema & Oportunidade

Desenvolvedores iniciantes têm dificuldade em descobrir e absorver todas as funcionalidades do Claude Code apenas pela documentação oficial (em inglês, densa e técnica). Um quiz gamificado em PT-BR reduz a barreira de entrada, testa o conhecimento de forma lúdica e cria um loop de aprendizado por reforço imediato.

---

## 3. Público-alvo

| Perfil | Descrição |
|---|---|
| **Primário** | Devs iniciantes que acabaram de conhecer ou começaram a usar o Claude Code |
| **Secundário** | Devs intermediários que querem validar o próprio conhecimento |

---

## 4. Formato do Quiz

- **Tipo de pergunta:** Verdadeiro ou Falso (V/F) exclusivamente
- **Total de perguntas:** 30 perguntas distribuídas em 3 níveis
- **Seleção:** Aleatória dentro de cada nível a cada sessão (replayability)
- **Fluxo:** O usuário escolhe um nível → responde 10 perguntas → vê resultado final

### 4.1 Níveis de Dificuldade

| Nível | Rótulo | Foco | Qtd |
|---|---|---|---|
| 1 | 🌱 Iniciante | Conceitos de negócio, o que é, para que serve, casos de uso | 10 |
| 2 | ⚡ Intermediário | Comandos básicos, fluxos de uso, integrações comuns | 10 |
| 3 | 🔥 Avançado | Hooks, MCP servers, configurações, SDK, comportamentos internos | 10 |

---

## 5. Funcionalidades (MVP)

### 5.1 Tela Inicial (Home)
- Nome do quiz e tagline motivacional
- Seleção de nível (cards clicáveis com ícone e descrição)
- Indicador de progresso/total de perguntas por nível

### 5.2 Tela de Quiz
- Barra de progresso (ex: "Pergunta 3 de 10")
- Afirmação centralizada em destaque
- Dois botões grandes: **VERDADEIRO** e **FALSO**
- Timer visual opcional (sem penalidade, apenas informativo)
- Animação de acerto/erro imediata (verde/vermelho + ícone)
- Feedback explicativo após cada resposta: por que é V ou F, com contexto sobre o Claude Code

### 5.3 Tela de Resultado Final
- Score: X/10 acertos
- Classificação dinâmica baseada no score:

| Score | Título | Mensagem |
|---|---|---|
| 0–3 | 🐣 Curioso | "Hora de explorar o Claude Code!" |
| 4–6 | 🚀 Aprendiz | "Você está no caminho certo!" |
| 7–9 | 🧠 Praticante | "Impressionante! Quase um expert." |
| 10 | 🏆 Claude Expert | "Perfeito! Você domina o Claude Code." |

- Botão "Tentar novamente" (mesmo nível)
- Botão "Mudar nível"
- Botão "Ver respostas" (revisão das perguntas com gabarito)

---

## 6. Banco de Perguntas (exemplos por nível)

### Nível 1 — Iniciante (negócio/conceito)

1. **V** — Claude Code é uma ferramenta de linha de comando (CLI) desenvolvida pela Anthropic para auxiliar desenvolvedores diretamente no terminal.  
2. **F** — Claude Code substitui completamente um IDE como VS Code ou JetBrains.  
3. **V** — Claude Code pode ler, editar e criar arquivos diretamente no sistema de arquivos do desenvolvedor.  
4. **F** — Para usar o Claude Code, é obrigatório ter uma conta paga na Anthropic.  
5. **V** — Claude Code consegue entender o contexto de um repositório inteiro ao ser executado em um projeto.  
6. **F** — Claude Code só funciona em projetos JavaScript/TypeScript.  
7. **V** — Claude Code pode executar comandos de shell como `npm install` ou `git commit` em nome do usuário.  
8. **F** — Claude Code armazena permanentemente todo o código do usuário nos servidores da Anthropic.  
9. **V** — É possível usar o Claude Code diretamente pelo terminal sem abrir nenhuma interface gráfica.  
10. **F** — Claude Code é uma extensão que só funciona dentro do VS Code.  

### Nível 2 — Intermediário (uso e comandos)

1. **V** — O comando `/clear` no Claude Code limpa o histórico da conversa atual sem encerrar a sessão.  
2. **F** — O arquivo `CLAUDE.md` é gerado automaticamente pelo Claude Code e não pode ser editado pelo usuário.  
3. **V** — Claude Code suporta integração com IDEs como VS Code e JetBrains por meio de extensões oficiais.  
4. **V** — É possível passar instruções persistentes ao Claude Code criando um arquivo `CLAUDE.md` na raiz do projeto.  
5. **F** — O Claude Code não consegue rodar testes automatizados, apenas editar código.  
6. **V** — No modo interativo, o Claude Code mantém contexto da conversa entre diferentes perguntas da mesma sessão.  
7. **F** — O comando `--print` no Claude Code abre uma interface visual no navegador.  
8. **V** — Claude Code pode ser usado em modo não-interativo (headless) para automações em pipelines de CI/CD.  
9. **V** — O Claude Code possui um sistema de permissões que pede confirmação antes de executar ações destrutivas.  
10. **F** — Não é possível usar o Claude Code em sistemas operacionais Windows.  

### Nível 3 — Avançado (hooks, MCP, SDK, configurações)

1. **V** — Hooks no Claude Code permitem executar scripts customizados em resposta a eventos como antes ou depois de uma tool call.  
2. **F** — MCP (Model Context Protocol) é um protocolo proprietário exclusivo do Claude Code que não pode ser usado em outros LLMs.  
3. **V** — É possível configurar servidores MCP no Claude Code via arquivo `settings.json` para estender as capacidades do agente.  
4. **V** — O Claude Code Agent SDK permite criar agentes customizados que delegam subtarefas a outros agentes de forma orquestrada.  
5. **F** — O arquivo `settings.json` do Claude Code fica sempre em `~/.claude/settings.json` e não pode ser sobrescrito por configurações de projeto.  
6. **V** — O parâmetro `--allowedTools` pode ser usado para restringir quais ferramentas o Claude Code pode utilizar em uma execução.  
7. **F** — Hooks do tipo `PostToolUse` são executados antes da ferramenta ser chamada para validar a ação.  
8. **V** — Claude Code suporta prompt caching da API da Anthropic para reduzir latência e custo em conversas longas.  
9. **V** — É possível usar variáveis de ambiente como `ANTHROPIC_API_KEY` para autenticar o Claude Code sem configurações adicionais.  
10. **F** — O Claude Code não tem acesso a ferramentas de busca na web por padrão — esse comportamento não pode ser adicionado via MCP.  

---

## 7. Stack Técnica

| Camada | Tecnologia |
|---|---|
| Framework | **Next.js 14+** (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS |
| Animações | Framer Motion |
| Estado | React `useState` / `useReducer` (sem backend necessário) |
| Deploy | Vercel (zero-config com Next.js) |
| Dados | JSON estático (`/data/questions.json`) — sem banco de dados |

---

## 8. Arquitetura de Dados

```ts
// /data/questions.ts
interface Question {
  id: string;
  level: 1 | 2 | 3;
  statement: string;         // afirmação a ser julgada
  answer: boolean;           // true = Verdadeiro, false = Falso
  explanation: string;       // feedback educativo exibido após a resposta
}
```

---

## 9. Estrutura de Pastas (Next.js App Router)

```
/quiz
├── app/
│   ├── page.tsx              # Home — seleção de nível
│   ├── quiz/
│   │   ├── [level]/
│   │   │   └── page.tsx      # Tela de quiz para o nível selecionado
│   └── resultado/
│       └── page.tsx          # Tela de resultado final
├── components/
│   ├── LevelCard.tsx
│   ├── QuestionCard.tsx
│   ├── AnswerButton.tsx
│   ├── FeedbackOverlay.tsx
│   ├── ProgressBar.tsx
│   └── ResultCard.tsx
├── data/
│   └── questions.ts          # Banco de 30 perguntas
├── lib/
│   └── quiz.ts               # Lógica de shuffle, score, classificação
└── public/
    └── (ícones, favicon)
```

---

## 10. Design & UX

### Paleta de Cores (tema dark gamificado)
- Fundo: `#0D1117` (GitHub dark)
- Surface: `#161B22`
- Acento principal: `#F97316` (laranja vibrante — energia, ação)
- Acerto: `#22C55E` (verde)
- Erro: `#EF4444` (vermelho)
- Texto primário: `#F0F6FC`
- Texto secundário: `#8B949E`

### Tipografia
- Fonte principal: **Inter** (Google Fonts)
- Afirmações: `text-xl font-semibold`
- Feedback: `text-sm text-secondary`

### Animações (Framer Motion)
- Entrada da pergunta: slide-in da direita
- Feedback de acerto/erro: pulse + scale
- Transição para próxima pergunta: fade-out/fade-in
- Tela de resultado: confetti/bounce no score

---

## 11. Métricas de Sucesso (pós-lançamento)

| Métrica | Meta inicial |
|---|---|
| Taxa de conclusão do quiz | > 70% dos que iniciam |
| Tempo médio de sessão | 3–6 minutos |
| Taxa de replay (mesmo usuário, novo nível) | > 30% |
| Score médio nível Iniciante | 6–8/10 (indica calibragem correta) |

---

## 12. Fora de Escopo (MVP)

- Autenticação de usuário / login
- Leaderboard / ranking global
- Backend / banco de dados
- Suporte multilíngue
- Modo multiplayer
- Compartilhamento de resultado em redes sociais (post-MVP)

---

## 13. Critérios de Aceite do MVP

- [ ] 30 perguntas V/F implementadas, distribuídas nos 3 níveis
- [ ] Seleção aleatória de perguntas a cada sessão
- [ ] Feedback explicativo exibido após cada resposta
- [ ] Score calculado e classificação exibida na tela de resultado
- [ ] Responsivo: funciona bem em mobile (375px+) e desktop
- [ ] Deploy funcional na Vercel
- [ ] Performance: Lighthouse score > 90 em Performance e Acessibilidade
