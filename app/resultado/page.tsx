"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import { getClassification } from "@/lib/quiz";
import type { Classification } from "@/lib/quiz";
import ResultCard from "@/components/ResultCard";
import ReviewList from "@/components/ReviewList";
import type { Question } from "@/data/questions";

interface QuizResult {
  score: number;
  level: 1 | 2 | 3;
  answers: boolean[];
  questionIds: string[];
}

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [classification, setClassification] = useState<Classification | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const raw = sessionStorage.getItem("quizResult");
    if (!raw) {
      router.replace("/");
      return;
    }
    const parsed: QuizResult = JSON.parse(raw);
    setResult(parsed);
    setClassification(getClassification(parsed.score));
    const qs = parsed.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean) as Question[];
    setSessionQuestions(qs);
  }, [router]);

  if (!result || !classification) return null;

  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-4 py-16">
      <div className="w-full max-w-2xl">
        {!showReview ? (
          <ResultCard
            score={result.score}
            classification={classification}
            onRetry={() => router.push(`/quiz/${result.level}`)}
            onChangeLevel={() => router.push("/")}
            onReview={() => setShowReview(true)}
          />
        ) : (
          <div>
            <button
              onClick={() => setShowReview(false)}
              className="text-text-secondary hover:text-text-primary text-sm transition-colors mb-6 block"
            >
              ← Voltar ao resultado
            </button>
            <h2 className="text-xl font-bold text-text-primary mb-2">Revisão das respostas</h2>
            <p className="text-text-secondary text-sm mb-4">
              Você acertou <span className="text-correct font-semibold">{result.score}</span> de 10.
            </p>
            <ReviewList questions={sessionQuestions} userAnswers={result.answers} />
            <div className="flex flex-col gap-3 mt-8">
              <button
                onClick={() => router.push(`/quiz/${result.level}`)}
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-4 rounded-xl transition-colors"
              >
                Tentar novamente
              </button>
              <button
                onClick={() => router.push("/")}
                className="w-full bg-surface hover:bg-white/5 border border-white/20 text-text-primary font-semibold py-4 rounded-xl transition-colors"
              >
                Mudar nível
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
