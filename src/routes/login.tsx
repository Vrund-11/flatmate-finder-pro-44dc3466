import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — FlatMate" },
      { name: "description", content: "Secure passwordless login with email OTP." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Placeholder hook — wire to real backend
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep("otp");
  };

  const handleVerify = (code: string) => {
    if (code.length === 6) {
      navigate({ to: "/", search: { start: "1" } });
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-hero px-4 py-12">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-warning/20 blur-3xl" />

      <Link to="/" className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      <div className="relative w-full max-w-md animate-scale-in">
        <div className="glass rounded-[2rem] border border-border/60 p-8 shadow-glow">
          <div className="mb-6 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-soft">
              <ShieldCheck className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">Welcome to FlatMate</h1>
              <p className="text-xs text-muted-foreground">Secure passwordless sign-in</p>
            </div>
          </div>

          {step === "email" ? (
            <EmailStep email={email} setEmail={setEmail} onSubmit={handleSendOtp} />
          ) : (
            <OtpStep email={email} onVerify={handleVerify} onBack={() => setStep("email")} />
          )}

          <div className="mt-6 text-center text-xs text-muted-foreground">
            By continuing you agree to our <a href="#" className="font-medium text-foreground hover:text-primary">Terms</a> & <a href="#" className="font-medium text-foreground hover:text-primary">Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailStep({ email, setEmail, onSubmit }: { email: string; setEmail: (s: string) => void; onSubmit: (e: React.FormEvent) => void }) {
  return (
    <form onSubmit={onSubmit} className="animate-fade-up space-y-4">
      <h2 className="font-display text-2xl font-bold">Enter your email</h2>
      <p className="text-sm text-muted-foreground">We'll send you a 6-digit verification code.</p>

      <div className="relative">
        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="email"
          required
          autoFocus
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="h-13 w-full rounded-2xl border border-border bg-background pl-11 pr-4 py-3.5 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
      >
        Send code <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

function OtpStep({ email, onVerify, onBack }: { email: string; onVerify: (c: string) => void; onBack: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { inputs.current[0]?.focus(); }, []);

  const set = (i: number, v: string) => {
    const val = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) inputs.current[i + 1]?.focus();
    if (next.every(Boolean)) onVerify(next.join(""));
  };

  const onKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold">Check your inbox</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          We sent a 6-digit code to <span className="font-semibold text-foreground">{email}</span>
        </p>
      </div>

      <div className="flex justify-between gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { inputs.current[i] = el; }}
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => onKey(i, e)}
            className="h-14 w-full rounded-2xl border border-border bg-background text-center font-display text-xl font-bold outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        ))}
      </div>

      <button
        onClick={() => onVerify(digits.join(""))}
        className="w-full rounded-2xl bg-gradient-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
      >
        Verify & continue
      </button>

      <div className="flex items-center justify-between text-xs">
        <button onClick={onBack} className="font-medium text-muted-foreground hover:text-foreground">
          ← Use different email
        </button>
        <button className="font-medium text-primary hover:underline">Resend code</button>
      </div>
    </div>
  );
}
