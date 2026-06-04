"use client";

import { motion } from "framer-motion";

interface FeedbackOverlayProps {
  isCorrect: boolean;
  explanation: string;
  onNext: () => void;
}

export default function FeedbackOverlay({ isCorrect, explanation, onNext }: FeedbackOverlayProps) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`rounded-2xl border-2 p-6 ${
        isCorrect
          ? "bg-correct/10 border-correct/50"
          : "bg-wrong/10 border-wrong/50"
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{isCorrect ? "✅" : "❌"}</span>
        <p className={`font-bold text-lg ${isCorrect ? "text-correct" : "text-wrong"}`}>
          {isCorrect ? "Correto!" : "Incorreto!"}
        </p>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed mb-5">{explanation}</p>
      <button
        onClick={onNext}
        className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 rounded-xl transition-colors"
      >
        Próxima →
      </button>
    </motion.div>
  );
}
