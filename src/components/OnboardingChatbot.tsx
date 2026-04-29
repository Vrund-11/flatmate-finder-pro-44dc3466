import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Loader2, Search, Sparkles, X } from "lucide-react";
import { COUNTRIES, getCurrencyByCountry } from "@/lib/countries";

type Role = "provider" | "seeker";

type StepType = "chips" | "slider" | "country" | "city" | "multi-chips";

interface Step {
  id: string;
  bot: (answers: Answers) => string;
  type: StepType;
  options?: string[];
  suggestions?: string[];
  min?: number;
  max?: number;
  step?: number;
  branch?: Role | "both";
}

type AnswerValue = string | number | string[];
type Answers = Record<string, AnswerValue>;

const STEPS: Step[] = [
  {
    id: "role",
    bot: () => "Hey! 👋 I'm Mati, your FlatMate concierge. To get you the right matches — are you offering a place, or looking for one?",
    type: "chips",
    options: ["I have a room (Provider)", "I'm looking for a room (Seeker)"],
  },
  {
    id: "country",
    bot: (a) =>
      a.role === "provider"
        ? "Great. Which country is your place in?"
        : "Got it. Which country are you planning to move to?",
    type: "country",
    branch: "both",
  },
  {
    id: "city",
    bot: () => "And the city / neighbourhood?",
    type: "city",
    suggestions: ["Bangalore", "Mumbai", "Delhi", "Pune", "Hyderabad", "Gurgaon", "London", "Berlin", "Dubai", "Toronto"],
    branch: "both",
  },
  {
    id: "propertyType",
    bot: () => "What type of place are you offering?",
    type: "chips",
    options: ["Studio", "1BHK", "2BHK", "3BHK+", "PG / Co-living"],
    branch: "provider",
  },
  {
    id: "moveDate",
    bot: () => "When are you planning to move in?",
    type: "chips",
    options: ["This month", "Next month", "2–3 months", "Flexible"],
    branch: "seeker",
  },
  {
    id: "budget",
    bot: (a) =>
      a.role === "provider"
        ? "What's your monthly rent (per person)?"
        : "What's your monthly rent budget?",
    type: "slider",
    min: 5000,
    max: 100000,
    step: 1000,
    branch: "both",
  },
  {
    id: "food",
    bot: () => "Food preference? No judgement either way 🌱🍗",
    type: "chips",
    options: ["Vegetarian", "Eggetarian", "Non-vegetarian", "Vegan"],
    branch: "both",
  },
  {
    id: "sleep",
    bot: () => "Are you more of an early bird or a night owl?",
    type: "chips",
    options: ["Early bird 🌅", "Night owl 🌙", "Flexible ✨"],
    branch: "both",
  },
  {
    id: "cleanliness",
    bot: () => "How tidy is your home, ideally?",
    type: "chips",
    options: ["Spotless", "Tidy", "Relaxed"],
    branch: "both",
  },
  {
    id: "vibe",
    bot: () => "Last one — what's your home vibe?",
    type: "chips",
    options: ["Quiet & focused", "Balanced", "Social & lively"],
    branch: "both",
  },
  {
    id: "gender",
    bot: () => "Any gender preference for your flatmate(s)?",
    type: "chips",
    options: ["Same gender", "Any gender", "No preference"],
    branch: "both",
  },
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialRole?: Role;
}

// Placeholder hook — wire to real backend
function handleOnboardingComplete(answers: Answers) {
  // eslint-disable-next-line no-console
  console.log("[FlatMate] Onboarding complete:", answers);
}

export function OnboardingChatbot({ open, onOpenChange, initialRole }: Props) {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>({});
  const [stepIdx, setStepIdx] = useState(0);
  const [typing, setTyping] = useState(false);
  const [budget, setBudget] = useState(20000);
  const [finishing, setFinishing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset / pre-seed when modal opens
  useEffect(() => {
    if (!open) return;
    if (initialRole) {
      const roleLabel = initialRole === "provider" ? "I have a room (Provider)" : "I'm looking for a room (Seeker)";
      setAnswers({ role: roleLabel });
      setStepIdx(1);
    } else {
      setAnswers({});
      setStepIdx(0);
    }
    setBudget(20000);
    setFinishing(false);
  }, [open, initialRole]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const role: Role | undefined = useMemo(() => {
    const r = answers.role;
    if (typeof r !== "string") return undefined;
    return r.startsWith("I have") ? "provider" : "seeker";
  }, [answers.role]);

  // Derive the active path of steps based on current role
  const path = useMemo(() => {
    return STEPS.filter((s) => !s.branch || s.branch === "both" || s.branch === role);
  }, [role]);

  // Map global stepIdx (in STEPS) to a path index for progress
  const pathIdx = useMemo(() => {
    const current = STEPS[Math.min(stepIdx, STEPS.length - 1)];
    const idx = path.findIndex((s) => s.id === current?.id);
    return idx === -1 ? path.length : idx;
  }, [path, stepIdx]);

  const currentStep: Step | undefined = STEPS[stepIdx];

  // Typing indicator between steps
  useEffect(() => {
    if (!open || finishing) return;
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 600);
    return () => clearTimeout(t);
  }, [stepIdx, open, finishing]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [stepIdx, typing, finishing]);

  const advanceFrom = (idx: number, nextRole?: Role) => {
    const effectiveRole = nextRole ?? role;
    for (let i = idx + 1; i < STEPS.length; i++) {
      const s = STEPS[i];
      if (!s.branch || s.branch === "both" || s.branch === effectiveRole) return i;
    }
    return STEPS.length; // finished
  };

  const submitAnswer = (val: AnswerValue) => {
    if (!currentStep) return;
    const next = { ...answers, [currentStep.id]: val };
    setAnswers(next);

    let nextRole = role;
    if (currentStep.id === "role" && typeof val === "string") {
      nextRole = val.startsWith("I have") ? "provider" : "seeker";
    }

    const nextIdx = advanceFrom(stepIdx, nextRole);
    if (nextIdx >= STEPS.length) {
      // Finish flow
      setFinishing(true);
      handleOnboardingComplete(next);
      setTimeout(() => {
        onOpenChange(false);
        navigate({ to: "/dashboard" });
      }, 1400);
    } else {
      setStepIdx(nextIdx);
    }
  };

  // Build the visible conversation: every step before current that's on the active path
  const visible = useMemo(() => {
    const items: { step: Step; answer?: AnswerValue }[] = [];
    for (let i = 0; i <= stepIdx && i < STEPS.length; i++) {
      const s = STEPS[i];
      if (s.branch && s.branch !== "both" && s.branch !== role) continue;
      items.push({ step: s, answer: answers[s.id] });
    }
    return items;
  }, [stepIdx, role, answers]);

  if (!open) return null;

  const currency = getCurrencyByCountry(answers.country as string | undefined);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close onboarding"
        onClick={() => onOpenChange(false)}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-in fade-in"
      />

      {/* Modal */}
      <div className="relative flex h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border/60 bg-background shadow-elevated animate-in slide-in-from-bottom-4 sm:h-[640px] sm:rounded-3xl">
        {/* Header */}
        <div className="relative border-b border-border/50 bg-gradient-to-br from-primary-soft/60 to-background px-5 pb-4 pt-5">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-success" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Mati · AI Concierge</p>
              <p className="text-xs text-muted-foreground">Online · usually replies in 1s</p>
            </div>
            <div className="text-xs font-medium text-muted-foreground">
              {Math.min(pathIdx + 1, path.length)} / {path.length}
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-primary transition-all duration-500"
              style={{ width: `${((Math.min(pathIdx + 1, path.length)) / path.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Chat */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto bg-gradient-hero px-4 py-5">
          <div className="space-y-4">
            {visible.map(({ step, answer }, i) => {
              const isCurrent = i === visible.length - 1 && !finishing;
              return (
                <div key={step.id} className="space-y-3">
                  <BotBubble text={step.bot(answers)} />
                  {!isCurrent && answer !== undefined && (
                    <UserBubble text={formatAnswer(step, answer, currency)} />
                  )}
                </div>
              );
            })}

            {typing && !finishing && <TypingIndicator />}

            {finishing && (
              <div className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-card">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <p className="text-sm font-medium">Finding your best matches…</p>
              </div>
            )}
          </div>
        </div>

        {/* Input area */}
        {!typing && !finishing && currentStep && (
          <div className="border-t border-border/50 bg-background/95 px-4 py-4 backdrop-blur-xl">
            <Answerer
              step={currentStep}
              budget={budget}
              setBudget={setBudget}
              currency={currency}
              onAnswer={submitAnswer}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function formatAnswer(step: Step, val: AnswerValue, currency: string): string {
  if (step.type === "slider" && typeof val === "number") {
    return `${currency}${val.toLocaleString()}`;
  }
  if (step.type === "country" && typeof val === "string") {
    const c = COUNTRIES.find((x) => x.code === val);
    return c ? `${c.flag}  ${c.name}` : val;
  }
  if (Array.isArray(val)) return val.join(", ");
  return String(val);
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
  currency,
  onAnswer,
}: {
  step: Step;
  budget: number;
  setBudget: (n: number) => void;
  currency: string;
  onAnswer: (v: AnswerValue) => void;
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
          <span className="text-xs text-muted-foreground">{currency}{step.min!.toLocaleString()}</span>
          <span className="font-display text-2xl font-bold text-primary">{currency}{budget.toLocaleString()}</span>
          <span className="text-xs text-muted-foreground">{currency}{step.max!.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={step.min}
          max={step.max}
          step={step.step ?? 500}
          value={budget}
          onChange={(e) => setBudget(parseInt(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-glow"
        />
        <button
          onClick={() => onAnswer(budget)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
        >
          Confirm <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  if (step.type === "country") {
    return <CountryPicker onPick={(code) => onAnswer(code)} />;
  }

  if (step.type === "city") {
    return <CityInput suggestions={step.suggestions ?? []} onSubmit={(v) => onAnswer(v)} />;
  }

  return null;
}

function CountryPicker({ onPick }: { onPick: (code: string) => void }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
      <div className="flex items-center gap-2 border-b border-border/60 px-3 py-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search countries…"
          className="w-full bg-transparent py-1.5 text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <ul className="max-h-56 overflow-y-auto py-1">
        {filtered.length === 0 && (
          <li className="px-4 py-3 text-sm text-muted-foreground">No matches</li>
        )}
        {filtered.map((c) => (
          <li key={c.code}>
            <button
              type="button"
              onClick={() => onPick(c.code)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-primary-soft hover:text-primary"
            >
              <span className="text-lg leading-none">{c.flag}</span>
              <span className="flex-1 font-medium">{c.name}</span>
              <span className="text-xs text-muted-foreground">{c.currency}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CityInput({ suggestions, onSubmit }: { suggestions: string[]; onSubmit: (v: string) => void }) {
  const [val, setVal] = useState("");
  const submit = () => {
    const v = val.trim();
    if (v) onSubmit(v);
  };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onSubmit(s)}
            className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium shadow-card transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:text-primary"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
          placeholder="Or type a city…"
          className="flex-1 rounded-2xl border border-border bg-background px-4 py-3 text-sm shadow-card outline-none transition-colors focus:border-primary"
        />
        <button
          onClick={submit}
          disabled={!val.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
