"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SUGGESTIONS = [
  "What has Rayyan built?",
  "Which projects use AI?",
  "What is his tech stack?",
  "Has he contributed to open source?",
];

const GREETING =
  "Hi, I am a small AI assistant that knows Rayyan's projects. Ask me anything about his work.";

export default function AskRayyan() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy, open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function send(text) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // Skip the greeting: the server only needs the real conversation.
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply || data.error || "Something went wrong." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "I could not reach the server. Email contact@rayyanmasroor.com instead." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask Rayyan"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="flex h-[30rem] max-h-[75vh] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-stroke bg-surface shadow-card"
          >
            <div className="flex items-center justify-between border-b border-stroke px-4 py-3">
              <div>
                <p className="font-display text-lg italic text-text-primary">Ask Rayyan</p>
                <p className="eyebrow !text-[10px]">AI, answers from his projects</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="text-muted transition-colors hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === "user"
                      ? "ml-8 rounded-2xl rounded-br-sm bg-text-primary px-3 py-2 text-bg"
                      : "mr-8 rounded-2xl rounded-bl-sm border border-stroke bg-bg px-3 py-2 text-text-primary"
                  }
                >
                  {m.content}
                </div>
              ))}
              {busy && (
                <div className="mr-8 inline-flex gap-1 rounded-2xl border border-stroke bg-bg px-3 py-3" aria-label="Thinking">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted"
                      style={{ animationDelay: `${d * 150}ms` }}
                    />
                  ))}
                </div>
              )}
              {messages.length === 1 && !busy && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-stroke px-3 py-1.5 text-xs text-muted transition-colors hover:border-muted hover:text-text-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2 border-t border-stroke p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={300}
                placeholder="Ask about a project..."
                aria-label="Your question"
                className="min-w-0 flex-1 rounded-full border border-stroke bg-bg px-4 py-2 text-sm text-text-primary outline-none placeholder:text-muted focus:border-muted"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="rounded-full bg-text-primary px-4 py-2 text-sm text-bg transition-opacity disabled:opacity-40"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2.5 text-sm text-text-primary shadow-card transition-transform hover:scale-105"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
        Ask Rayyan
        <kbd className="hidden rounded border border-stroke px-1.5 text-[10px] text-muted sm:inline">Ctrl K</kbd>
      </button>
    </div>
  );
}
