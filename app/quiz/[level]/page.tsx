"use client";

import { useEffect, useReducer } from "react";
import { useRouter, useParams } from "next/navigation";
import { questions } from "@/data/questions";
import { getQuestionsForLevel, calculateScore } from "@/lib/quiz";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import AnswerButton from "@/components/AnswerButton";
import FeedbackOverlay from "@/components/FeedbackOverlay";
import type { Question } from "@/data/questions";

type Phase = "answering" | "feedback";

interface State {
  sessionQuestions: Question[];
  currentIndex: number;
  answers: boolean[];
  phase: Phase;
  lastAnswerCorrect: boolean | null;
  userAnswer: boolean | null;
}

type Action =
  | { type: "ANSWER"; payload: boolean }
  | { type: "NEXT" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ANSWER": {
      const correct = action.payload === state.sessionQuestions[state.currentIndex].answer;
      return {
        ...state,
        phase: "feedback",
        lastAnswerCorrect: correct,
        userAnswer: action.payload,
        answers: [...state.answers, action.payload],
      };
    }
    case "NEXT": {
      return {
        ...state,
        phase: "answering",
        currentIndex: state.currentIndex + 1,
        lastAnswerCorrect: null,
        userAnswer: null,
      };
    }
    default:
      return state;
  }
}

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const levelParam = params?.level as string;

  const level = Number(levelParam) as 1 | 2 | 3;

  useEffect(() => {
    if (!["1", "2", "3"].includes(levelParam)) {
      router.replace("/");
    }
  }, [levelParam, router]);

  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    sessionQuestions: getQuestionsForLevel(level, questions),
    currentIndex: 0,
    answers: [],
    phase: "answering" as Phase,
    lastAnswerCorrect: null,
    userAnswer: null,
  }));

  const { sessionQuestions, currentIndex, answers, phase, lastAnswerCorrect, userAnswer } = state;
  const currentQuestion = sessionQuestions[currentIndex];

  useEffect(() => {
    if (phase === "feedback" && currentIndex === 9 && lastAnswerCorrect !== null) {
      const score = calculateScore(answers, sessionQuestions);
      sessionStorage.setItem(
        "quizResult",
        JSON.stringify({
          score,
          level,
          answers,
          questionIds: sessionQuestions.map((q) => q.id),
        })
      );
    }
  }, [phase, currentIndex, lastAnswerCorrect, answers, sessionQuestions, level]);

  function handleNext() {
    if (currentIndex === 9) {
      router.push("/resultado");
    } else {
      dispatch({ type: "NEXT" });
    }
  }

  if (!currentQuestion) return null;

  const verdadeiroState =
    phase === "feedback"
      ? currentQuestion.answer === true
        ? "correct"
        : userAnswer === true
          ? "wrong"
          : "idle"
      : "idle";

  const falsoState =
    phase === "feedback"
      ? currentQuestion.answer === false
        ? "correct"
        : userAnswer === false
          ? "wrong"
          : "idle"
      : "idle";

  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-4 py-10">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="text-text-secondary hover:text-text-primary text-sm transition-colors"
          >
            ← Início
          </button>
        </div>

        <ProgressBar current={currentIndex + 1} total={10} />

        <QuestionCard
          statement={currentQuestion.statement}
          questionNumber={currentIndex}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnswerButton
            label="VERDADEIRO"
            disabled={phase === "feedback"}
            state={verdadeiroState}
            onClick={() => dispatch({ type: "ANSWER", payload: true })}
          />
          <AnswerButton
            label="FALSO"
            disabled={phase === "feedback"}
            state={falsoState}
            onClick={() => dispatch({ type: "ANSWER", payload: false })}
          />
        </div>

        {phase === "feedback" && lastAnswerCorrect !== null && (
          <FeedbackOverlay
            isCorrect={lastAnswerCorrect}
            explanation={currentQuestion.explanation}
            onNext={handleNext}
          />
        )}
      </div>
    </main>
  );
}
