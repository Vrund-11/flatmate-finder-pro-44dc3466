import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Briefcase, ChevronLeft, ChevronRight, MapPin, MessageCircle, Moon, PawPrint, Share2, Soup, Sparkles, Sun } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TrustBadge } from "@/components/TrustBadge";
import { MatchScoreRing } from "@/components/MatchScoreRing";
import { matches } from "@/lib/mockData";

export const Route = createFileRoute("/profile/$id")({
  loader: ({ params }) => {
    const m = matches.find((x) => x.id === params.id) || matches[0];
    if (!m) throw notFound();
    return m;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} — FlatMate` : "Profile — FlatMate" },
      { name: "description", content: loaderData?.bio ?? "Verified flatmate profile." },
      { property: "og:image", content: loaderData?.cover ?? "" },
    ],
  }),
  component: ProfilePage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center">
      <Link to="/dashboard">Back to discover</Link>
    </div>
  ),
});

function ProfilePage() {
  const m = Route.useLoaderData();
  const [photoIdx, setPhotoIdx] = useState(0);

  const next = () => setPhotoIdx((i) => (i + 1) % m.photos.length);
  const prev = () => setPhotoIdx((i) => (i - 1 + m.photos.length) % m.photos.length);

  return (
    <div className="min-h-screen bg-gradient-hero pb-32 md:pb-24">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-6 md:px-6">
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to matches
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* LEFT */}
          <div>
            {/* Photo carousel */}
            <div className="relative overflow-hidden rounded-[2rem] shadow-elevated">
              <img
                src={m.photos[photoIdx]}
                alt={`Room ${photoIdx + 1}`}
                className="aspect-[16/10] w-full object-cover transition-all"
              />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <div className="flex gap-2">
                  {m.verified && <TrustBadge />}
                  {m.premium && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-premium px-2.5 py-1 text-[11px] font-semibold text-premium-foreground shadow-soft">
                      <Sparkles className="h-3 w-3" /> Premium
                    </span>
                  )}
                </div>
                <button className="rounded-full bg-background/80 p-2 backdrop-blur-md transition-colors hover:bg-background">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow-elevated backdrop-blur-md transition-transform hover:scale-110">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow-elevated backdrop-blur-md transition-transform hover:scale-110">
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {m.photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === photoIdx ? "w-8 bg-primary-foreground" : "w-1.5 bg-primary-foreground/50"}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails masonry */}
            <div className="mt-3 grid grid-cols-3 gap-3">
              {m.photos.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIdx(i)}
                  className={`overflow-hidden rounded-2xl transition-all ${i === photoIdx ? "ring-4 ring-primary" : "opacity-70 hover:opacity-100"}`}
                >
                  <img src={p} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>

            {/* Identity */}
            <div className="mt-8 flex items-start gap-4">
              <img src={m.avatar} alt={m.name} className="h-20 w-20 rounded-2xl object-cover shadow-card" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-3xl font-bold tracking-tight">{m.name}, {m.age}</h1>
                  {m.verified && <TrustBadge />}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {m.occupation}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {m.location}</span>
                </div>
              </div>
            </div>

            {/* About */}
            <section className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-bold">About</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{m.bio}</p>
            </section>

            {/* House Rules */}
            <section className="mt-6">
              <h2 className="font-display text-lg font-bold">House Rules</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <RuleCard icon={<Soup className="h-5 w-5" />} label="Food" value={m.rules.food} />
                <RuleCard icon={<Sun className="h-5 w-5" />} label="Schedule" value={m.rules.sleep} />
                <RuleCard icon={<Moon className="h-5 w-5" />} label="Smoking" value={m.rules.smoking} />
                <RuleCard icon={<PawPrint className="h-5 w-5" />} label="Pets" value={m.rules.pets} />
              </div>
            </section>

            {/* Lifestyle chips */}
            <section className="mt-6">
              <h2 className="font-display text-lg font-bold">Lifestyle</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {m.prefs.map((p) => (
                  <span key={p} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium shadow-card">
                    {p}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT — sticky on desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-elevated">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Monthly rent</div>
                  <div className="font-display text-3xl font-bold text-primary">₹{m.rent.toLocaleString()}</div>
                </div>
                <MatchScoreRing score={m.matchScore} size={64} stroke={5} />
              </div>

              <Link
                to="/messages/$id"
                params={{ id: m.id }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" /> Message {m.name.split(" ")[0]}
              </Link>

              <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background py-3 text-sm font-semibold transition-colors hover:bg-secondary">
                Schedule a video tour
              </button>

              <div className="mt-5 space-y-2 border-t border-border pt-5 text-xs">
                <Stat label="Response rate" value="98%" />
                <Stat label="Replies in" value="under 1 hour" />
                <Stat label="Member since" value="Mar 2024" />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile sticky bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Rent</div>
            <div className="font-display text-xl font-bold text-primary">₹{m.rent.toLocaleString()}/mo</div>
          </div>
          <MatchScoreRing score={m.matchScore} size={44} stroke={4} />
          <Link
            to="/messages/$id"
            params={{ id: m.id }}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
          >
            <MessageCircle className="h-4 w-4" /> Message
          </Link>
        </div>
      </div>
    </div>
  );
}

function RuleCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card transition-transform hover:-translate-y-0.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">{icon}</div>
      <div className="mt-3 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-sm font-semibold">{value}</div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
