import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Lock, Sparkles, X, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — FlatMate" },
      { name: "description", content: "Simple plans. Cancel anytime. Verified members find their flatmate 3× faster." },
      { property: "og:title", content: "FlatMate Pricing" },
    ],
  }),
  component: Pricing,
});

const plans = [
  {
    id: "free",
    name: "Starter",
    price: 0,
    tagline: "Try the basics",
    features: ["5 matches per day", "View basic profiles", "Send 3 messages / week", "Community support"],
    excluded: ["Unlimited contacts", "Priority listing", "Read receipts"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 499,
    tagline: "Most loved by movers",
    popular: true,
    features: [
      "Unlimited matches",
      "Unlimited messages",
      "Verified-only filter",
      "Read receipts & typing",
      "Priority in search results",
      "AI compatibility report",
    ],
    excluded: ["Concierge support"],
  },
  {
    id: "elite",
    name: "Elite",
    price: 1499,
    tagline: "White-glove experience",
    features: [
      "Everything in Pro",
      "Personal concierge",
      "Verified-tour scheduling",
      "Background checks included",
      "Early access to listings",
      "1-on-1 relocation help",
    ],
    excluded: [],
  },
];

function Pricing() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");
  const [checkout, setCheckout] = useState<typeof plans[number] | null>(null);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Cancel anytime · 7-day refund
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">
            Pricing that <span className="text-gradient-primary">moves</span> with you
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Verified Pro members find their flatmate <strong className="text-foreground">3× faster</strong> on average.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-card">
            {(["monthly", "yearly"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all ${
                  period === p ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground"
                }`}
              >
                {p} {p === "yearly" && <span className="ml-1 text-[10px] font-bold opacity-90">−20%</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Plans */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = period === "yearly" ? Math.round(plan.price * 0.8) : plan.price;
            return (
              <div
                key={plan.id}
                className={`relative animate-fade-up rounded-[2rem] border p-7 shadow-card transition-all ${
                  plan.popular
                    ? "border-primary/40 bg-card shadow-glow lg:-translate-y-4 lg:scale-[1.04]"
                    : "border-border bg-card hover:-translate-y-1"
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-primary opacity-20 blur-2xl" />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
                        <Zap className="h-3 w-3 fill-current" /> Most Popular
                      </span>
                    </div>
                  </>
                )}

                <div>
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
                </div>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold">₹{price}</span>
                  <span className="text-sm text-muted-foreground">/ {period === "yearly" ? "mo, billed yearly" : "month"}</span>
                </div>

                <button
                  onClick={() => setCheckout(plan)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                    plan.popular
                      ? "bg-gradient-primary text-primary-foreground shadow-glow"
                      : "border border-border bg-background text-foreground hover:bg-secondary"
                  }`}
                >
                  {plan.price === 0 ? "Get started" : "Choose plan"}
                </button>

                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/20">
                        <Check className="h-2.5 w-2.5 text-success" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.excluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground/70">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-muted">
                        <X className="h-2.5 w-2.5" />
                      </span>
                      <span className="line-through">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Trust strip */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 text-center text-sm shadow-card md:p-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> 256-bit encryption</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> 50K+ verified users</span>
            <span className="inline-flex items-center gap-1.5">★ 4.9 / 5 average rating</span>
          </div>
        </div>
      </div>

      <Footer />

      {checkout && <CheckoutModal plan={checkout} period={period} onClose={() => setCheckout(null)} />}
    </div>
  );
}

function CheckoutModal({ plan, period, onClose }: { plan: typeof plans[number]; period: string; onClose: () => void }) {
  const price = period === "yearly" ? Math.round(plan.price * 0.8) * 12 : plan.price;
  const [loading, setLoading] = useState(false);

  // Placeholder Razorpay hook
  const handlePay = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onClose(); }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative m-4 w-full max-w-md animate-scale-in rounded-[2rem] border border-border bg-card p-6 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-secondary">
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold">Confirm your plan</h3>
        <p className="mt-1 text-sm text-muted-foreground">You're upgrading to <strong className="text-foreground">{plan.name}</strong>.</p>

        <div className="mt-5 rounded-2xl border border-border bg-background p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{plan.name} ({period})</span>
            <span className="font-semibold">₹{price.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GST (18%)</span>
            <span className="font-semibold">₹{Math.round(price * 0.18).toLocaleString()}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
            <span className="font-semibold">Total today</span>
            <span className="font-display text-xl font-bold text-primary">
              ₹{Math.round(price * 1.18).toLocaleString()}
            </span>
          </div>
        </div>

        <button
          onClick={handlePay}
          disabled={loading}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70"
        >
          {loading ? "Processing…" : <>Pay securely with Razorpay <Lock className="h-4 w-4" /></>}
        </button>

        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Secured by 256-bit SSL · Powered by Razorpay
        </p>
      </div>
    </div>
  );
}
