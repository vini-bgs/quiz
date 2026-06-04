"use client";

import { useRouter } from "next/navigation";
import LevelCard from "@/components/LevelCard";

const levels = [
  {
    level: 1 as const,
    icon: "🌱",
    label: "Iniciante",
    description: "Conceitos de negócio, o que é, para que serve e casos de uso do Claude Code.",
  },
  {
    level: 2 as const,
    icon: "⚡",
    label: "Intermediário",
    description: "Comandos básicos, fluxos de uso, integrações comuns e boas práticas.",
  },
  {
    level: 3 as const,
    icon: "🔥",
    label: "Avançado",
    description: "Hooks, MCP servers, configurações, Agent SDK e comportamentos internos.",
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <p className="text-5xl mb-4">🤖</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            Você conhece o{" "}
            <span className="text-accent">Claude Code</span>?
          </h1>
          <p className="text-text-secondary text-lg">
            Teste seus conhecimentos com 10 perguntas Verdadeiro ou Falso. Escolha o nível e
            descubra o quanto você sabe!
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {levels.map((l) => (
            <LevelCard
              key={l.level}
              {...l}
              onClick={() => router.push(`/quiz/${l.level}`)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
