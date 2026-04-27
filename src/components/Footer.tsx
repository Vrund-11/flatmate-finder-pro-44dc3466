import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary">
                <Home className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold">
                Flat<span className="text-gradient-primary">Mate</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Find your perfect flatmate before you land.
            </p>
          </div>
          <FooterCol title="Product" links={["Discover", "Pricing", "Trust & Safety", "AI Matching"]} />
          <FooterCol title="Company" links={["About", "Careers", "Press", "Contact"]} />
          <FooterCol title="Legal" links={["Privacy", "Terms", "Cookies", "Refunds"]} />
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} FlatMate. Made with care in India.</span>
          <span>v1.0 · All systems operational</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
