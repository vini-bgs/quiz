# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Interactive quiz web app — "Você conhece o Claude Code?" — teaching Brazilian developers about Claude Code through a gamified True/False format. 30 questions across 3 difficulty levels, 10 per session (randomly selected). PT-BR only.

## Stack

- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State:** React `useState` / `useReducer` (no backend, no database)
- **Data:** Static JSON/TS file at `/data/questions.ts`
- **Deploy:** Vercel

## Commands

```bash
npm run dev       # start dev server
npm run build     # production build
npm run lint      # ESLint
npm run typecheck # tsc --noEmit
```

## Architecture

### Data model

```ts
// /data/questions.ts
interface Question {
  id: string;
  level: 1 | 2 | 3;
  statement: string;   // afirmação a ser julgada
  answer: boolean;     // true = Verdadeiro, false = Falso
  explanation: string; // feedback educativo exibido após a resposta
}
```

All 30 questions live in this single file. Each session draws 10 questions per level via a shuffle utility in `/lib/quiz.ts`.

### Routing (App Router)

| Route | Purpose |
|---|---|
| `/` | Home — level selection |
| `/quiz/[level]` | Quiz screen for the chosen level (1, 2, or 3) |
| `/resultado` | Final result screen |

Quiz state (current question index, answers, score) is held in client-side React state inside `/quiz/[level]/page.tsx`. No server actions or API routes are needed.

### Key components

- `LevelCard` — clickable card on home screen to choose difficulty
- `QuestionCard` — displays the current statement
- `AnswerButton` — VERDADEIRO / FALSO; shows green/red feedback inline
- `FeedbackOverlay` — explanation shown after each answer
- `ProgressBar` — "Pergunta X de 10"
- `ResultCard` — final score + dynamic title/message

### Score classification (result screen)

| Score | Title | Message |
|---|---|---|
| 0–3 | 🐣 Curioso | "Hora de explorar o Claude Code!" |
| 4–6 | 🚀 Aprendiz | "Você está no caminho certo!" |
| 7–9 | 🧠 Praticante | "Impressionante! Quase um expert." |
| 10 | 🏆 Claude Expert | "Perfeito! Você domina o Claude Code." |

### Design tokens

| Token | Value |
|---|---|
| Background | `#0D1117` |
| Surface | `#161B22` |
| Accent | `#F97316` (orange) |
| Correct | `#22C55E` (green) |
| Wrong | `#EF4444` (red) |
| Text primary | `#F0F6FC` |
| Text secondary | `#8B949E` |
| Font | Inter (Google Fonts) |

### Animations (Framer Motion)

- Question entry: slide-in from right
- Answer feedback: pulse + scale
- Question transition: fade-out / fade-in
- Result screen: bounce/confetti on score display

## Out of scope (MVP)

Auth, leaderboard, backend, database, multilingual support, multiplayer, social sharing.
