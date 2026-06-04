import { Question } from "@/data/questions";

export interface Classification {
  emoji: string;
  title: string;
  message: string;
}

export function getQuestionsForLevel(level: 1 | 2 | 3, allQuestions: Question[]): Question[] {
  const filtered = allQuestions.filter((q) => q.level === level);
  return [...filtered].sort(() => Math.random() - 0.5).slice(0, 10);
}

export function calculateScore(answers: boolean[], sessionQuestions: Question[]): number {
  return answers.reduce((acc, answer, i) => {
    return acc + (answer === sessionQuestions[i].answer ? 1 : 0);
  }, 0);
}

export function getClassification(score: number): Classification {
  if (score === 10) {
    return { emoji: "🏆", title: "Claude Expert", message: "Perfeito! Você domina o Claude Code." };
  }
  if (score >= 7) {
    return { emoji: "🧠", title: "Praticante", message: "Impressionante! Quase um expert." };
  }
  if (score >= 4) {
    return { emoji: "🚀", title: "Aprendiz", message: "Você está no caminho certo!" };
  }
  return { emoji: "🐣", title: "Curioso", message: "Hora de explorar o Claude Code!" };
}
