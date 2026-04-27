import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Tell us about you — FlatMate" },
      { name: "description", content: "Quick AI-guided onboarding to find your ideal flatmate." },
    ],
  }),
  component: Onboarding,
});

interface Step {
  id: string;
  bot: string;
  type: "chips" | "slider" | "text";
  options?: string[];
  min?: number;
  max?: number;
  prefix?: string;
}

const steps: Step[] = [
  { id: "city", bot: "Hey there! 👋 I'm Mati, your FlatMate concierge. Which city are you looking in?", type: "chips", options: ["Bangalore", "Mumbai", "Delhi", "Pune", "Hyderabad", "Other"] },
  { id: "budget", bot: "Nice. What's your monthly rent budget?", type: "slider", min: 8000, max: 60000, prefix: "₹" },
  { id: "food", bot: "Food preference? No judgement either way 🌱🍗", type: "chips", options: ["Vegetarian", "Eggetarian", "Non-vegetarian", "Vegan"] },
  { id: "sleep", bot: "Are you more of an early bird or a night owl?", type: "chips", options: ["Early bird 🌅", "Night owl 🌙", "Flexible ✨"] },
  { id: "vibe", bot: "Last one — what's your home vibe?", type: "chips", options: ["Quiet & focused", "Social & lively", "Balanced mix"] },
];

function Onboarding() {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [budget, setBudget] = useState(20000);
  const [typing, setTyping] = useState(false);
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const visible = steps.slice(0, stepIdx + 1);

  useEffect(() => {
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 700);
    return () => clearTimeout(t);
  }, [stepIdx]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [stepIdx, typing]);

  const handleAnswer = (val: string | number) => {
    setAnswers({ ...answers, [steps[stepIdx].id]: val });
    if (stepIdx < steps.length - 1) {
      setStepIdx(stepIdx + 1);
    } else {
      setTimeout(() => navigate({ to: "/dashboard" }), 600);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-hero">
      {/* Header */}
      <div className="mx-auto w-full max-w-2xl px-4 pt-6">
        <div className="glass flex items-center gap-3 rounded-2xl border border-border/50 px-4 py-3 shadow-card">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-success" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Mati · AI Concierge</p>
            <p className="text-xs text-muted-foreground">Online · usually replies in 1s</p>
          </div>
          <div className="text-xs font-medium text-muted-foreground">
            Step {Math.min(stepIdx + 1, steps.length)} / {steps.length}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-primary transition-all duration-500"
            style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Chat */}
      <div ref={scrollRef} className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-4">
          {visible.map((s, i) => {
            const answered = i < stepIdx;
            const ans = answers[s.id];
            return (
              <div key={s.id} className="space-y-3">
                <BotBubble text={s.bot} />
                {answered && ans !== undefined && (
                  <UserBubble text={typeof ans === "number" ? `₹${ans.toLocaleString()}` : String(ans)} />
                )}
              </div>
            );
          })}

          {typing && <TypingIndicator />}
        </div>
      </div>

      {/* Input area */}
      {!typing && stepIdx < steps.length && (
        <div className="sticky bottom-0 border-t border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-4 py-4">
            <Answerer step={steps[stepIdx]} budget={budget} setBudget={setBudget} onAnswer={handleAnswer} />
          </div>
        </div>
      )}
    </div>
  );
}

function BotBubble({ text }: { text: string }) {
  return (
    <div className="flex animate-fade-up items-end gap-2">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary shadow-soft">
        <Sparkles className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-card px-4 py-3 text-sm shadow-card">
        {text}
      </div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex animate-fade-up justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-gradient-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-soft">
        {text}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary shadow-soft">
        <Sparkles className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="rounded-2xl rounded-bl-md bg-card px-4 py-3 shadow-card">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Answerer({
  step,
  budget,
  setBudget,
  onAnswer,
}: {
  step: Step;
  budget: number;
  setBudget: (n: number) => void;
  onAnswer: (v: string | number) => void;
}) {
  if (step.type === "chips") {
    return (
      <div className="flex flex-wrap gap-2">
        {step.options!.map((o) => (
          <button
            key={o}
            onClick={() => onAnswer(o)}
            className="rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium shadow-card transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:text-primary"
          >
            {o}
          </button>
        ))}
      </div>
    );
  }

  if (step.type === "slider") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{step.prefix}{step.min!.toLocaleString()}</span>
          <span className="font-display text-2xl font-bold text-primary">{step.prefix}{budget.toLocaleString()}</span>
          <span className="text-xs text-muted-foreground">{step.prefix}{step.max!.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={step.min}
          max={step.max}
          step={500}
          value={budget}
          onChange={(e) => setBudget(parseInt(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-glow"
        />
        <button
          onClick={() => onAnswer(budget)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-glow"
        >
          Confirm <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return null;
}
