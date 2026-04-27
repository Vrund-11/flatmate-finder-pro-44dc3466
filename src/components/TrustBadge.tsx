import { ShieldCheck } from "lucide-react";

export function TrustBadge({ label = "Verified" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-success px-2.5 py-1 text-[11px] font-semibold text-success-foreground shadow-soft">
      <ShieldCheck className="h-3 w-3" />
      {label}
    </span>
  );
}
