import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, BedDouble, Brain, MessageSquare, Search, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TrustBadge } from "@/components/TrustBadge";
import { OnboardingChatbot } from "@/components/OnboardingChatbot";
import heroImg from "@/assets/hero-apartment.jpg";
import profile1 from "@/assets/profile-1.jpg";
import profile2 from "@/assets/profile-2.jpg";
import profile3 from "@/assets/profile-3.jpg";

type IndexSearch = { start?: string; role?: "provider" | "seeker" };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): IndexSearch => ({
    start: typeof s.start === "string" ? s.start : undefined,
    role: s.role === "provider" || s.role === "seeker" ? s.role : undefined,
  }),
  head: () => ({
    meta: [
      { title: "FlatMate — Find Your Perfect Flatmate Before You Land" },
      { name: "description", content: "AI-powered matching, real-time chat, and verified profiles. India's most trusted way to find a flatmate." },
      { property: "og:title", content: "FlatMate — Find Your Perfect Flatmate Before You Land" },
      { property: "og:description", content: "AI-powered matching, real-time chat, and verified profiles." },
    ],
  }),
  component: Index,
});

function Index() {
  const search = useSearch({ from: "/" });
  const [chatOpen, setChatOpen] = useState(false);
  const [initialRole, setInitialRole] = useState<"provider" | "seeker" | undefined>(undefined);

  // Auto-open if redirected here with ?start=1
  useEffect(() => {
    if (search.start) {
      setInitialRole(search.role);
      setChatOpen(true);
    }
  }, [search.start, search.role]);

  const openChat = (role?: "provider" | "seeker") => {
    setInitialRole(role);
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      <Hero onStart={() => openChat()} />
      <CtaCards onSeeker={() => openChat("seeker")} onProvider={() => openChat("provider")} />
      <HowItWorks />
      <SocialProof />
      <Footer />
      <OnboardingChatbot open={chatOpen} onOpenChange={setChatOpen} initialRole={initialRole} />
    </div>
  );
}

function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-12 pt-16 md:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered · Trusted by 50,000+
          </div>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Find Your Perfect <br />
            <span className="text-gradient-primary">Flatmate</span> Before <br />
            You Land.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            India's premium flatmate marketplace. Verified profiles, AI matching, and real-time chat — so moving feels less like a gamble.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground shadow-card transition-colors hover:bg-secondary"
            >
              Browse Listings
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[profile1, profile2, profile3].map((src, i) => (
                <img key={i} src={src} alt="" loading="lazy" className="h-9 w-9 rounded-full border-2 border-background object-cover" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-warning">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                <span className="ml-1 text-xs font-semibold text-foreground">4.9</span>
              </div>
              <p className="text-xs text-muted-foreground">12,400+ flatmates matched this month</p>
            </div>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="relative overflow-hidden rounded-[2rem] shadow-glow">
            <img src={heroImg} alt="Modern apartment interior" width={1920} height={1080} className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          </div>

          {/* Floating cards */}
          <div className="absolute -left-4 top-10 hidden animate-float rounded-2xl border border-border bg-background/95 p-3 shadow-elevated backdrop-blur-md md:flex md:items-center md:gap-3">
            <img src={profile1} alt="" loading="lazy" className="h-11 w-11 rounded-xl object-cover" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Anaya, 26</span>
                <TrustBadge />
              </div>
              <p className="text-xs text-muted-foreground">96% match · Indiranagar</p>
            </div>
          </div>

          <div className="absolute -bottom-4 -right-2 hidden rounded-2xl border border-border bg-background/95 p-3 shadow-elevated backdrop-blur-md md:flex md:items-center md:gap-3" style={{ animation: "float 6s ease-in-out infinite", animationDelay: "1s" }}>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-success">
              <ShieldCheck className="h-5 w-5 text-success-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold">Identity Verified</p>
              <p className="text-xs text-muted-foreground">AI + Government ID</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaCards({ onSeeker, onProvider }: { onSeeker: () => void; onProvider: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-5 md:grid-cols-2">
        <button
          type="button"
          onClick={onSeeker}
          className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-left shadow-card hover-lift"
        >
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary-soft blur-2xl transition-transform group-hover:scale-125" />
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
              <Search className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">I need a Room</h3>
            <p className="mt-2 text-muted-foreground">Tell us your vibe. We'll match you with verified flatmates already living in your dream neighbourhood.</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Find a place <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onProvider}
          className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-left shadow-card hover-lift"
        >
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-warning/20 blur-2xl transition-transform group-hover:scale-125" />
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-premium shadow-soft">
              <BedDouble className="h-6 w-6 text-premium-foreground" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">I have a Room</h3>
            <p className="mt-2 text-muted-foreground">List once. Get pre-screened, compatible flatmate enquiries — no more late-night spam DMs.</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              List your room <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}

function HowItWorks() {
  const items = [
    { icon: Brain, title: "AI Matching", desc: "Our model studies 40+ lifestyle signals — sleep schedule, food, work hours — to surface only people you'd genuinely vibe with.", color: "primary" },
    { icon: MessageSquare, title: "Real-time Chat", desc: "Built-in messenger with read-receipts, typing indicators, and secure phone-share approvals. No more switching apps.", color: "success" },
    { icon: ShieldCheck, title: "Trust Verification", desc: "Every profile is verified with government ID, live selfie, and AI face-match. Zero ghost accounts.", color: "premium" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">How it works</span>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Move in with <span className="text-gradient-primary">confidence</span>.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Three layers of trust, one beautiful experience.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((it, i) => (
          <div
            key={it.title}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card hover-lift"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              it.color === "primary" ? "bg-gradient-primary" : it.color === "success" ? "bg-gradient-success" : "bg-gradient-premium"
            } shadow-soft`}>
              <it.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SocialProof() {
  const stats = [
    { num: "50K+", label: "Verified users" },
    { num: "12K", label: "Matches this month" },
    { num: "4.9★", label: "App Store rating" },
    { num: "98%", label: "Would recommend" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <div className="rounded-[2rem] bg-gradient-primary p-8 text-primary-foreground shadow-glow md:p-12">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="font-display text-4xl font-bold md:text-5xl">{s.num}</div>
              <div className="mt-1 text-sm opacity-80">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
