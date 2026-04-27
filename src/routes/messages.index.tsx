import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { conversations } from "@/lib/mockData";

export const Route = createFileRoute("/messages/")({
  head: () => ({
    meta: [
      { title: "Messages — FlatMate" },
      { name: "description", content: "Your conversations with potential flatmates." },
    ],
  }),
  component: Inbox,
});

function Inbox() {
  return (
    <div className="min-h-screen bg-gradient-hero pb-24">
      <Navbar />

      <div className="mx-auto max-w-2xl px-4 pt-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">Messages</h1>
        <p className="mt-1 text-muted-foreground">Stay in sync with your matches.</p>

        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search conversations…"
            className="h-12 w-full rounded-2xl border border-border bg-card pl-11 pr-4 text-sm shadow-card outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
          {conversations.map((c, i) => (
            <Link
              key={c.id}
              to="/messages/$id"
              params={{ id: c.id }}
              className={`flex items-center gap-3 px-4 py-4 transition-colors hover:bg-secondary/60 ${
                i !== conversations.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="relative">
                <img src={c.avatar} alt={c.name} className="h-12 w-12 rounded-full object-cover" />
                {c.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-success" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="truncate text-sm font-semibold">{c.name}</span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{c.time}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate text-xs ${c.unread ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {c.lastMessage}
                  </span>
                  {c.unread > 0 && (
                    <span className="ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
