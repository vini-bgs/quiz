"use client";

import { Question } from "@/data/questions";

interface ReviewListProps {
  questions: Question[];
  userAnswers: boolean[];
}

export default function ReviewList({ questions, userAnswers }: ReviewListProps) {
  return (
    <div className="space-y-4 mt-4">
      {questions.map((q, i) => {
        const correct = userAnswers[i] === q.answer;
        return (
          <div
            key={q.id}
            className={`border rounded-xl p-4 ${correct ? "border-correct/40 bg-correct/5" : "border-wrong/40 bg-wrong/5"}`}
          >
            <div className="flex gap-2 items-start mb-2">
              <span className="text-lg">{correct ? "✅" : "❌"}</span>
              <p className="text-text-primary text-sm font-medium leading-snug">{q.statement}</p>
            </div>
            <p className="text-xs text-text-secondary mt-1">
              <span className="font-semibold">Resposta correta:</span>{" "}
              {q.answer ? "Verdadeiro" : "Falso"} — {q.explanation}
            </p>
          </div>
        );
      })}
    </div>
  );
}
