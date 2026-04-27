import { Link } from "@tanstack/react-router";
import { Home, MessageCircle, Sparkles, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto mt-3 w-full max-w-6xl px-4">
        <nav className="glass flex items-center justify-between rounded-2xl border border-border/50 px-4 py-3 shadow-card">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Home className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Flat<span className="text-gradient-primary">Mate</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <Link
              to="/dashboard"
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              Discover
            </Link>
            <Link
              to="/messages"
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              Messages
            </Link>
            <Link
              to="/pricing"
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              Pricing
            </Link>
            <Link
              to="/settings"
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              Settings
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/pricing"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-premium px-3 py-1.5 text-xs font-semibold text-premium-foreground shadow-soft sm:flex"
            >
              <Sparkles className="h-3.5 w-3.5" /> Go Pro
            </Link>
            <Link
              to="/login"
              className="rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
            >
              Sign In
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border/50 bg-background/85 px-2 py-2 shadow-glow backdrop-blur-xl md:hidden">
        <MobileTab to="/dashboard" icon={<Home className="h-5 w-5" />} label="Home" />
        <MobileTab to="/messages" icon={<MessageCircle className="h-5 w-5" />} label="Chat" />
        <MobileTab to="/pricing" icon={<Sparkles className="h-5 w-5" />} label="Pro" />
        <MobileTab to="/settings" icon={<User className="h-5 w-5" />} label="Me" />
      </div>
    </header>
  );
}

function MobileTab({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center gap-0.5 rounded-full px-4 py-1.5 text-[10px] font-medium text-muted-foreground transition-colors"
      activeProps={{ className: "bg-primary text-primary-foreground" }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
