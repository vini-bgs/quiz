"use client";

import { motion } from "framer-motion";

type ButtonState = "idle" | "correct" | "wrong";

interface AnswerButtonProps {
  label: string;
  disabled: boolean;
  state: ButtonState;
  onClick: () => void;
}

const stateStyles: Record<ButtonState, string> = {
  idle: "bg-surface border-white/20 text-text-primary hover:border-accent hover:bg-accent/10",
  correct: "bg-correct/20 border-correct text-correct",
  wrong: "bg-wrong/20 border-wrong text-wrong",
};

const stateIcon: Record<ButtonState, string> = {
  idle: "",
  correct: " ✓",
  wrong: " ✗",
};

export default function AnswerButton({ label, disabled, state, onClick }: AnswerButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? {} : { scale: 0.97 }}
      animate={state !== "idle" ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.3 }}
      className={`w-full border-2 rounded-2xl py-5 text-lg font-bold tracking-wide transition-colors disabled:cursor-default ${stateStyles[state]}`}
    >
      {label}
      {stateIcon[state]}
    </motion.button>
  );
}
