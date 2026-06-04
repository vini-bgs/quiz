"use client";

import { motion } from "framer-motion";
import { Classification } from "@/lib/quiz";

interface ResultCardProps {
  score: number;
  classification: Classification;
  onRetry: () => void;
  onChangeLevel: () => void;
  onReview: () => void;
}

export default function ResultCard({
  score,
  classification,
  onRetry,
  onChangeLevel,
  onReview,
}: ResultCardProps) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mb-6"
      >
        <p className="text-7xl mb-4">{classification.emoji}</p>
        <p className="text-6xl font-bold text-text-primary">
          {score}
          <span className="text-3xl text-text-secondary">/10</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <p className="text-2xl font-bold text-accent mb-2">{classification.title}</p>
        <p className="text-text-secondary">{classification.message}</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col gap-3"
      >
        <button
          onClick={onRetry}
          className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-4 rounded-xl transition-colors"
        >
          Tentar novamente
        </button>
        <button
          onClick={onChangeLevel}
          className="w-full bg-surface hover:bg-white/5 border border-white/20 text-text-primary font-semibold py-4 rounded-xl transition-colors"
        >
          Mudar nível
        </button>
        <button
          onClick={onReview}
          className="w-full text-text-secondary hover:text-text-primary text-sm py-2 transition-colors underline underline-offset-4"
        >
          Ver respostas
        </button>
      </motion.div>
    </div>
  );
}
