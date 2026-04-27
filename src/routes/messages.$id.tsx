import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Phone, Send, ShieldCheck, Smile, Video } from "lucide-react";
import { conversations, sampleChat, type ChatMessage } from "@/lib/mockData";

export const Route = createFileRoute("/messages/$id")({
  loader: ({ params }) => {
    const conv = conversations.find((c) => c.id === params.id) || conversations[0];
    return conv;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `Chat with ${loaderData.name} — FlatMate` : "Chat — FlatMate" },
    ],
  }),
  component: ChatRoom,
});

function ChatRoom() {
  const conv = Route.useLoaderData();
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChat);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Placeholder send hook — wire to Firebase
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { id: String(Date.now()), from: "me", text: input, time: "now" }]);
    setInput("");
  };

  const approvePhone = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => m.id === id ? { ...m, type: "text", text: "📞 +91 98••• 4267 (shared)" } : m),
    );
  };

  return (
    <div className="flex h-screen flex-col bg-gradient-hero">
      {/* Header */}
      <header className="glass border-b border-border/50 px-4 py-3 shadow-card">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Link to="/messages" className="rounded-full p-2 transition-colors hover:bg-secondary">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="relative">
            <img src={conv.avatar} alt={conv.name} className="h-10 w-10 rounded-full object-cover" />
            {conv.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-success" />}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold leading-tight">{conv.name}</p>
            <p className="text-[11px] text-muted-foreground">{conv.online ? "Active now" : "Offline"}</p>
          </div>
          <button className="rounded-full p-2 transition-colors hover:bg-secondary"><Phone className="h-5 w-5" /></button>
          <button className="rounded-full p-2 transition-colors hover:bg-secondary"><Video className="h-5 w-5" /></button>
        </div>
      </header>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {/* Date divider */}
          <div className="my-2 flex items-center gap-3 text-[11px] text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            <span>Today</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {messages.map((m) => {
            if (m.type === "phone-request") {
              return (
                <PhoneRequestCard key={m.id} onApprove={() => approvePhone(m.id)} />
              );
            }
            return <MessageBubble key={m.id} m={m} />;
          })}
        </div>
      </div>

      {/* Composer */}
      <form onSubmit={send} className="border-t border-border bg-background/90 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <button type="button" className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <Smile className="h-5 w-5" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="h-12 flex-1 rounded-full border border-border bg-card px-4 text-sm outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
          <button
            type="submit"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform hover:scale-105 disabled:opacity-50"
            disabled={!input.trim()}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

function MessageBubble({ m }: { m: ChatMessage }) {
  const me = m.from === "me";
  return (
    <div className={`flex animate-fade-up ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] px-4 py-2.5 text-sm shadow-soft ${
          me
            ? "rounded-2xl rounded-br-md bg-gradient-primary text-primary-foreground"
            : "rounded-2xl rounded-bl-md bg-card text-foreground"
        }`}
      >
        <p>{m.text}</p>
        <p className={`mt-1 text-[10px] ${me ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{m.time}</p>
      </div>
    </div>
  );
}

function PhoneRequestCard({ onApprove }: { onApprove: () => void }) {
  const [approved, setApproved] = useState(false);
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-sm animate-scale-in rounded-3xl border border-primary/30 bg-card p-5 shadow-elevated">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-primary shadow-soft">
            <Phone className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold">Phone number request</p>
            <p className="text-[11px] text-muted-foreground">Approve to securely share your contact.</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-primary-soft px-3 py-2 text-[11px] text-primary">
          <ShieldCheck className="h-3.5 w-3.5" />
          End-to-end encrypted · You can revoke anytime
        </div>

        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded-2xl border border-border bg-background py-2.5 text-sm font-semibold transition-colors hover:bg-secondary">
            Decline
          </button>
          <button
            onClick={() => { setApproved(true); setTimeout(onApprove, 400); }}
            disabled={approved}
            className="flex-1 rounded-2xl bg-gradient-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70"
          >
            {approved ? "Approved ✓" : "Approve"}
          </button>
        </div>
      </div>
    </div>
  );
}
