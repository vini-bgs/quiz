"use client";

import { motion } from "framer-motion";

interface QuestionCardProps {
  statement: string;
  questionNumber: number;
}

export default function QuestionCard({ statement, questionNumber }: QuestionCardProps) {
  return (
    <motion.div
      key={questionNumber}
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="bg-surface border border-white/10 rounded-2xl p-8 min-h-[180px] flex items-center"
    >
      <p className="text-text-primary text-xl font-semibold leading-relaxed">{statement}</p>
    </motion.div>
  );
}
