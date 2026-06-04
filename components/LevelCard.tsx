"use client";

import { motion } from "framer-motion";

interface LevelCardProps {
  level: 1 | 2 | 3;
  icon: string;
  label: string;
  description: string;
  onClick: () => void;
}

export default function LevelCard({ icon, label, description, onClick }: LevelCardProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="w-full bg-surface border border-white/10 rounded-2xl p-6 text-left flex flex-col gap-3 cursor-pointer hover:border-accent/50 transition-colors"
    >
      <span className="text-4xl">{icon}</span>
      <div>
        <p className="text-text-primary font-semibold text-lg">{label}</p>
        <p className="text-text-secondary text-sm mt-1">{description}</p>
      </div>
      <p className="text-xs text-accent font-medium">10 perguntas</p>
    </motion.button>
  );
}
