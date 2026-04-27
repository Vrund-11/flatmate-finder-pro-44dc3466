import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { Camera, CheckCircle2, FileCheck, Hand, ShieldCheck, Sparkles, Upload, User } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Trust & Verification — FlatMate" },
      { name: "description", content: "Get verified and unlock the full FlatMate experience." },
    ],
  }),
  component: Settings,
});

function Settings() {
  return (
    <div className="min-h-screen bg-gradient-hero pb-24">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 pt-8 md:px-6">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Trust & Safety</span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">Get verified</h1>
          <p className="mt-2 text-muted-foreground">Verified profiles get 4× more responses. Takes about 90 seconds.</p>
        </div>

        {/* Progress */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <ProgressPill label="Profile" done />
          <ProgressPill label="Identity" done />
          <ProgressPill label="Room photos" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <AiVerificationCard />
          <RoomUploadCard />
        </div>

        {/* Settings list */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
          <SettingsRow icon={<User className="h-5 w-5" />} title="Personal info" desc="Name, age, occupation, bio" />
          <SettingsRow icon={<Sparkles className="h-5 w-5" />} title="Preferences" desc="Re-run onboarding to refine matches" />
          <SettingsRow icon={<ShieldCheck className="h-5 w-5" />} title="Privacy & data" desc="Control what's visible on your profile" last />
        </div>
      </div>
    </div>
  );
}

function ProgressPill({ label, done }: { label: string; done?: boolean }) {
  return (
    <div className={`flex items-center gap-2 rounded-2xl border p-3 ${done ? "border-success/30 bg-success/10" : "border-border bg-card"}`}>
      <div className={`flex h-8 w-8 items-center justify-center rounded-full ${done ? "bg-gradient-success" : "border border-dashed border-border"}`}>
        {done ? <CheckCircle2 className="h-4 w-4 text-success-foreground" /> : <span className="text-xs font-semibold text-muted-foreground">·</span>}
      </div>
      <div>
        <div className="text-sm font-semibold">{label}</div>
        <div className="text-[11px] text-muted-foreground">{done ? "Verified" : "In progress"}</div>
      </div>
    </div>
  );
}

function AiVerificationCard() {
  const [scanning, setScanning] = useState(false);
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary shadow-soft">
          <Hand className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">AI Human Verification</h3>
          <p className="text-xs text-muted-foreground">Show a peace sign ✌️ to prove you're real</p>
        </div>
      </div>

      {/* Webcam frame */}
      <div className="relative mt-5 aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary-soft to-warning/10">
        {/* corner brackets */}
        <span className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-primary rounded-tl-lg" />
        <span className="absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-primary rounded-tr-lg" />
        <span className="absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-primary rounded-bl-lg" />
        <span className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-primary rounded-br-lg" />

        <div className="flex h-full flex-col items-center justify-center gap-3">
          <div className="text-7xl">✌️</div>
          <div className="rounded-full bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur">
            {scanning ? "Scanning…" : "Awaiting gesture"}
          </div>
        </div>

        {scanning && (
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 animate-shimmer" />
        )}
      </div>

      <button
        onClick={() => { setScanning(true); setTimeout(() => setScanning(false), 2400); }}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-glow"
      >
        <Camera className="h-4 w-4" /> Start verification
      </button>
    </div>
  );
}

function RoomUploadCard() {
  const [files, setFiles] = useState<{ name: string; progress: number }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Placeholder upload hook
  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const newFiles = Array.from(list).map((f) => ({ name: f.name, progress: 0 }));
    setFiles((prev) => [...prev, ...newFiles]);
    newFiles.forEach((nf, idx) => {
      const tick = setInterval(() => {
        setFiles((prev) => {
          const i = prev.length - newFiles.length + idx;
          if (!prev[i]) { clearInterval(tick); return prev; }
          if (prev[i].progress >= 100) { clearInterval(tick); return prev; }
          const next = [...prev];
          next[i] = { ...next[i], progress: Math.min(100, next[i].progress + 12) };
          return next;
        });
      }, 200);
    });
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-success shadow-soft">
          <FileCheck className="h-5 w-5 text-success-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Room Photos</h3>
          <p className="text-xs text-muted-foreground">AI scans for authenticity & quality</p>
        </div>
      </div>

      <button
        onClick={() => inputRef.current?.click()}
        className="mt-5 flex w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-primary/40 bg-primary-soft/40 px-6 py-10 transition-colors hover:bg-primary-soft"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
          <Upload className="h-5 w-5 text-primary-foreground" />
        </div>
        <p className="text-sm font-semibold">Drop photos here or click to upload</p>
        <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB · Max 12 photos</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </button>

      {/* File list */}
      <div className="mt-4 space-y-2">
        {files.map((f, i) => (
          <div key={i} className="rounded-2xl border border-border bg-background p-3">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="truncate">{f.name}</span>
              <span className={f.progress === 100 ? "text-success" : "text-muted-foreground"}>
                {f.progress === 100 ? "✓ Verified" : `${f.progress}%`}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full transition-all duration-200 ${f.progress === 100 ? "bg-gradient-success" : "bg-gradient-primary"}`}
                style={{ width: `${f.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsRow({ icon, title, desc, last }: { icon: React.ReactNode; title: string; desc: string; last?: boolean }) {
  return (
    <button className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/50 ${last ? "" : "border-b border-border"}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">{icon}</div>
      <div className="flex-1">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <span className="text-muted-foreground">›</span>
    </button>
  );
}
