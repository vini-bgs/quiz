# 🤖 Você conhece o Claude Code?

Quiz interativo e gamificado sobre o [Claude Code](https://claude.ai/code) em **PT-BR**. Teste seus conhecimentos com perguntas Verdadeiro ou Falso em três níveis de dificuldade.

---

## ✨ Funcionalidades

- **30 perguntas** distribuídas em 3 níveis: Iniciante, Intermediário e Avançado
- **Seleção aleatória** de 10 perguntas por sessão — sempre diferente a cada rodada
- **Feedback explicativo** após cada resposta, com contexto sobre o Claude Code
- **Classificação dinâmica** ao final: de 🐣 Curioso a 🏆 Claude Expert
- **Revisão completa** das respostas ao terminar o quiz
- **Animações fluidas** com Framer Motion
- **100% client-side** — sem backend, sem banco de dados

---

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

```bash
# Build de produção
npm run build

# Verificar tipos
npm run typecheck
```

---

## 🗂️ Estrutura do projeto

```
├── app/
│   ├── page.tsx               # Home — seleção de nível
│   ├── quiz/[level]/page.tsx  # Tela do quiz (nível 1, 2 ou 3)
│   └── resultado/page.tsx     # Resultado final com score e classificação
├── components/                # Componentes reutilizáveis (cards, botões, feedback)
├── data/
│   └── questions.ts           # Banco de 30 perguntas V/F com explicações
└── lib/
    └── quiz.ts                # Lógica de shuffle, score e classificação
```

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS |
| Animações | Framer Motion |
| Estado | React `useReducer` (sem backend) |
| Deploy | Vercel |

---

## 🎯 Níveis do quiz

| Nível | Foco |
|---|---|
| 🌱 Iniciante | O que é o Claude Code, casos de uso, conceitos gerais |
| ⚡ Intermediário | Comandos, fluxos de uso, integrações, CLAUDE.md |
| 🔥 Avançado | Hooks, MCP servers, Agent SDK, configurações avançadas |

---

## 📊 Classificação final

| Score | Título |
|---|---|
| 0–3 | 🐣 Curioso |
| 4–6 | 🚀 Aprendiz |
| 7–9 | 🧠 Praticante |
| 10 | 🏆 Claude Expert |

---

## 🌐 Deploy

O projeto está configurado para deploy zero-config na [Vercel](https://vercel.com). Basta conectar o repositório — nenhuma variável de ambiente é necessária.
