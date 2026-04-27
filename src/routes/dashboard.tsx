import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, MessageCircle, SlidersHorizontal, Search, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TrustBadge } from "@/components/TrustBadge";
import { MatchScoreRing } from "@/components/MatchScoreRing";
import { matches, type Match } from "@/lib/mockData";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Discover flatmates — FlatMate" },
      { name: "description", content: "Browse AI-matched, verified flatmates near you." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [filter, setFilter] = useState<"all" | "verified" | "premium">("all");

  const filtered = matches.filter((m) => {
    if (filter === "verified") return m.verified;
    if (filter === "premium") return m.premium;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-hero pb-24">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        {/* Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3 w-3" /> 12 new matches today
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Hey, your top picks ✨
            </h1>
            <p className="mt-1 text-muted-foreground">Hand-curated by our AI based on your preferences.</p>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search by name, neighbourhood, or vibe…"
              className="h-12 w-full rounded-2xl border border-border bg-card pl-11 pr-4 text-sm shadow-card outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "verified", "premium"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium capitalize transition-all ${
                  filter === f
                    ? "bg-gradient-primary text-primary-foreground shadow-glow"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
            <button className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium shadow-card hover:border-primary">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m, i) => (
            <MatchCard key={m.id} match={m} delay={i * 80} />
          ))}
          {[...matches, ...matches].slice(0, 6).map((m, i) => (
            <MatchCard key={`extra-${i}`} match={{ ...m, id: `extra-${i}` }} delay={(i + filtered.length) * 80} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MatchCard({ match, delay }: { match: Match; delay: number }) {
  return (
    <Link
      to="/profile/$id"
      params={{ id: match.id }}
      className="group relative animate-fade-up overflow-hidden rounded-3xl border border-border bg-card shadow-card hover-lift"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Cover */}
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={match.cover}
          alt={`${match.name}'s room`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 top-3 flex gap-2">
          {match.verified && <TrustBadge />}
          {match.premium && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-premium px-2.5 py-1 text-[11px] font-semibold text-premium-foreground shadow-soft">
              <Sparkles className="h-3 w-3" /> Premium
            </span>
          )}
        </div>

        {/* Match score */}
        <div className="absolute right-3 top-3 rounded-full bg-background/90 p-1 shadow-elevated backdrop-blur-md">
          <MatchScoreRing score={match.matchScore} size={48} stroke={4} />
        </div>

        {/* Avatar overlap */}
        <div className="absolute -bottom-7 left-5">
          <img
            src={match.avatar}
            alt={match.name}
            loading="lazy"
            className="h-14 w-14 rounded-2xl border-4 border-card object-cover shadow-elevated"
          />
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pb-5 pt-9">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold leading-tight">
              {match.name}, {match.age}
            </h3>
            <p className="text-xs text-muted-foreground">{match.occupation}</p>
          </div>
          <div className="text-right">
            <div className="font-display text-lg font-bold text-primary">₹{(match.rent / 1000).toFixed(0)}k</div>
            <div className="text-[10px] text-muted-foreground">/mo</div>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" /> {match.location}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {match.prefs.slice(0, 3).map((p) => (
            <span key={p} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              {p}
            </span>
          ))}
        </div>

        <button
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02]"
          onClick={(e) => { e.preventDefault(); }}
        >
          <MessageCircle className="h-4 w-4" /> Message
        </button>
      </div>
    </Link>
  );
}
