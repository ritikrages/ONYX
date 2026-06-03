"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { Mic, MicVocal, Send, Sparkles, Volume2, X } from "lucide-react";
import FloatingOrb from "@/components/ui/FloatingOrb";
import FuturisticCard from "@/components/ui/FuturisticCard";

type TutorRole = "user" | "assistant";

type TutorMessage = {
  id: string;
  role: TutorRole;
  content: string;
  createdAt: number;
};

function uid() {
  // deterministic id to satisfy purity/lint rules
  return "id" + Date.now().toString(16);

}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.65)]"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -4, 0] }}
          transition={{ duration: 1.05, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function PromptChip({
  text,
  onClick,
  accent,
}: {
  text: string;
  onClick: () => void;
  accent: "cyan" | "purple" | "magenta";
}) {
  const accentCls =
    accent === "cyan"
      ? "border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.12),rgba(34,211,238,0.04))] shadow-[0_0_50px_rgba(34,211,238,0.10)]"
      : accent === "purple"
        ? "border-purple-300/20 bg-[linear-gradient(180deg,rgba(167,139,250,0.12),rgba(167,139,250,0.04))] shadow-[0_0_50px_rgba(167,139,250,0.10)]"
        : "border-fuchsia-300/20 bg-[linear-gradient(180deg,rgba(244,114,182,0.12),rgba(244,114,182,0.04))] shadow-[0_0_50px_rgba(244,114,182,0.10)]";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={
        "relative flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur " +
        accentCls
      }
    >
      <span
        aria-hidden
        className={
          "h-2 w-2 rounded-full " +
          (accent === "cyan"
            ? "bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
            : accent === "purple"
              ? "bg-purple-300 shadow-[0_0_18px_rgba(167,139,250,0.55)]"
              : "bg-fuchsia-300 shadow-[0_0_18px_rgba(244,114,182,0.55)]")
        }
      />
      <span className="relative">{text}</span>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full opacity-0 hover:opacity-100"
        style={{
          background:
            "radial-gradient(220px circle at 20% 0%, rgba(34,211,238,0.22), transparent 55%), radial-gradient(220px circle at 80% 0%, rgba(167,139,250,0.18), transparent 55%)",
        }}
      />
    </motion.button>
  );
}

function MessageBubble({ msg }: { msg: TutorMessage }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={isUser ? "self-end max-w-[88%]" : "self-start max-w-[88%]"}
    >
      <div
        className={
          isUser
            ? "rounded-[18px] rounded-tr-[8px] border border-white/12 bg-white/6 backdrop-blur-xl px-4 py-3 text-white/90 shadow-[0_0_40px_rgba(255,255,255,0.05)]"
            : "rounded-[18px] rounded-tl-[8px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(167,139,250,0.06))] px-4 py-3 text-white/95 shadow-[0_0_44px_rgba(34,211,238,0.10)]"
        }
      >
        <div className="text-sm leading-6 whitespace-pre-wrap">{msg.content}</div>
      </div>
    </motion.div>
  );
}

export default function OnyxTutorWorkspace() {
  const { scrollY } = useScroll();
  const y = useSpring(scrollY, { stiffness: 170, damping: 30, restDelta: 0.001 });
  const orbFloat = useTransform(y, [0, 900], [0, 26]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [, setLastInteractionAt] = useState<number>(0);


  const [listening, setListening] = useState(false);


  const suggestions = useMemo(
    () => [
      { text: "Explain recursion visually", accent: "cyan" as const },
      { text: "Teach me in Hindi", accent: "purple" as const },
      { text: "Generate a quiz", accent: "magenta" as const },
      { text: "Simplify this topic", accent: "cyan" as const },
    ],
    []
  );

  const [messages, setMessages] = useState<TutorMessage[]>(() => [
    {
      id: "onyx-initial-message",
      role: "assistant",
      createdAt: 0,
      content:
        "I'm ONYX Tutor. Bring a topic and I'll map your learning gaps, remember the thread, and respond with micro-lessons that move you forward.",
    },
  ]);

  const recentTopics = messages.filter((m) => m.role === "user").slice(-4).reverse();

  const aiRecommendations = [
    "Focus on concept gaps with expressive analogies",
    "Convert explanations into visual metaphors",
    "Build quick checks after every lesson",
  ];

  const learningInsights = [
    { label: "Neural focus", value: "High", detail: "Strong adaptive rhythm" },
    { label: "Path efficiency", value: "72%", detail: "Ready for next checkpoint" },
    { label: "Engagement", value: "5 active threads", detail: "Session continuity intact" },
  ];

  const quickActions = [
    "Summarize this lesson",
    "Create practice quiz",
    "Switch to visual mode",
  ];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isThinking]);

  const generateAssistant = (userText: string) => {
    setLastInteractionAt(Date.now());

    const base = userText.trim().toLowerCase();
    const variants = [
      {
        when: () => base.includes("recursion"),
        text:
          "Recursion is like a stack of mirrors: each call solves a smaller version until the base case stops the chain.\n\nTry this: imagine writing a function that repeatedly calls itself with a shorter list. Then we'll build a tiny quiz to confirm understanding.",
      },
      {
        when: () => base.includes("quiz"),
        text:
          "Let's turn this into a calibration quiz.\n\n1. Define the core idea in one sentence.\n2. Choose the correct example.\n3. Predict what changes when one assumption shifts.\n\nReply with your answers and I'll adapt the next steps.",
      },
      {
        when: () => base.includes("hindi"),
        text:
          "Sure, I'll teach in Hindi.\n\nSabse pehle hum concept ko simple words mein samjhenge, phir short adaptive practice se confidence build karenge.\n\nAb batayein: aapka topic kya hai?",
      },
    ];

    const hit = variants.find((v) => v.when());
    if (hit) return hit.text;

    return (
      "Got it. I'll respond like a learning consciousness:\n\n- Identify your current gap\n- Create a micro-lesson\n- Deliver a short adaptive check\n\nTell me what part feels hardest right now: concept, steps, or examples?"
    );
  };

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    setDraft("");
    setLastInteractionAt(Date.now());

    const userMsg = {

      id: uid(),
      role: "user" as const,
      createdAt: Date.now(),
      content: trimmed,
    };

    // Append user message immediately
    setMessages((m) => [...m, userMsg]);
    setIsThinking(true);

    // Build conversation payload from current messages + new user message.
    const history = [...messages, userMsg]
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-12)
      .map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`Chat request failed: ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      // Create assistant message placeholder
      const assistantId = uid();
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", createdAt: Date.now(), content: "" },
      ]);

      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        if (!value) continue;
        const chunk = decoder.decode(value, { stream: true });
        acc += chunk;

        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: acc } : m))
        );
      }
    } catch {
      // Fallback to local response if streaming fails
      const full = generateAssistant(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: uid(), role: "assistant", createdAt: Date.now(), content: full },
      ]);
    } finally {
      setIsThinking(false);
    }
  }; 


  return (

    <div className="relative w-full">

      {/* Ambient orb & reflection */}
      <motion.div
        aria-hidden
        className="absolute -right-10 top-16 hidden md:block"
        style={{ y: orbFloat }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <FloatingOrb size={320} glow="cyan" />
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(600px circle at 20% 10%, rgba(34,211,238,0.12), transparent 55%), radial-gradient(700px circle at 80% 30%, rgba(167,139,250,0.10), transparent 55%), radial-gradient(900px circle at 50% 100%, rgba(0,0,0,0.65), transparent 55%)",
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        <FuturisticCard className="p-0">
          <div className="relative rounded-[26px] overflow-hidden">
            {/* Holo grid */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px]" />

            <div className="relative p-4 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                    ONYX Tutor
                  </div>
                  <div className="mt-3 text-white/95 text-2xl sm:text-3xl font-semibold tracking-tight">
                    A next-generation AI learning consciousness
                  </div>
                  <div className="mt-2 text-white/65 leading-7 max-w-2xl">
                    Holographic guidance, adaptive pacing, and emotionally intelligent feedback crafted like a cinematic operating system.
                  </div>
                </div>

                <div className="hidden lg:flex items-center gap-3">
                  <motion.div
                    animate={listening ? { rotate: 360 } : undefined}
                    transition={{ duration: 0.9, ease: "linear", repeat: listening ? Infinity : 0 }}
                    className={
                      "h-11 w-11 rounded-2xl border bg-white/5 backdrop-blur-xl grid place-items-center " +
                      (listening
                        ? "border-cyan-300/20 shadow-[0_0_50px_rgba(34,211,238,0.18)]"
                        : "border-white/10")
                    }
                  >
                    {listening ? <MicVocal className="h-5 w-5 text-cyan-300" /> : <Volume2 className="h-5 w-5 text-white/70" />}
                  </motion.div>

                  <button
                    type="button"
                    className="h-11 w-11 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl grid place-items-center text-white/70 hover:bg-white/10 transition-colors"
                    aria-label="Clear"
                    onClick={() => {
                      setMessages([
                        {
                          id: uid(),
                          role: "assistant",
                          createdAt: Date.now(),
                          content:
                            "I'm ONYX Tutor. Bring a topic and I'll map your learning gaps, remember the thread, and respond with micro-lessons that move you forward.",
                        },
                      ]);
                    }}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 xl:grid-cols-3">
                <div className="rounded-[22px] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
                    AI recommendations
                  </div>
                  <div className="mt-4 space-y-3">
                    {aiRecommendations.map((note) => (
                      <div
                        key={note}
                        className="rounded-[18px] border border-white/10 bg-white/5 p-3 text-sm text-white/80"
                      >
                        {note}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[22px] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
                    Learning insights
                  </div>
                  <div className="mt-4 space-y-3">
                    {learningInsights.map((item) => (
                      <div key={item.label} className="rounded-[18px] border border-white/10 bg-white/5 p-3">
                        <div className="text-sm font-semibold text-white/90">{item.value}</div>
                        <div className="text-[11px] text-white/50">{item.label}</div>
                        <div className="mt-2 text-[11px] text-white/60">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[22px] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
                    Roadmap signals
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-white/80">
                    <div className="rounded-[18px] border border-white/10 bg-white/5 p-3">
                      <div className="font-semibold text-white/90">Next checkpoint</div>
                      <div className="mt-1 text-[11px] text-white/60">Complete the micro-lesson and verify with a practice quiz.</div>
                    </div>
                    <div className="rounded-[18px] border border-white/10 bg-white/5 p-3">
                      <div className="font-semibold text-white/90">Priority skill</div>
                      <div className="mt-1 text-[11px] text-white/60">Visual reasoning and concept synthesis.</div>
                    </div>
                    <div className="rounded-[18px] border border-white/10 bg-white/5 p-3">
                      <div className="font-semibold text-white/90">Status</div>
                      <div className="mt-1 text-[11px] text-white/60">Ready for an adaptive checkpoint.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_0.95fr]">
                <div>
                  <div className="rounded-[22px] border border-white/10 bg-black/20 backdrop-blur-xl overflow-hidden">
                    <div
                      ref={containerRef}
                      className="h-[380px] sm:h-[420px] overflow-auto p-4 sm:p-6"
                    >
                      <div className="flex flex-col gap-4">
                        {messages.map((msg) => (
                          <MessageBubble key={msg.id} msg={msg} />
                        ))}

                        <AnimatePresence>
                          {isThinking && (
                            <motion.div
                              className="self-start max-w-[88%]"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <div className="rounded-[18px] rounded-tl-[8px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(167,139,250,0.06))] px-4 py-3 text-white/90 shadow-[0_0_44px_rgba(34,211,238,0.10)]">
                                <TypingIndicator />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Input */}
                    <div className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.06))] p-4 sm:p-5">
                      <div className="relative rounded-[18px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
                        <motion.div
                          aria-hidden
                          className="absolute inset-0 pointer-events-none opacity-80"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: draft.length ? 1 : 0.35 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            background:
                              "radial-gradient(420px circle at 10% 20%, rgba(34,211,238,0.16), transparent 55%), radial-gradient(420px circle at 90% 0%, rgba(167,139,250,0.12), transparent 55%)",
                          }}
                        />

                        <div className="relative flex items-end gap-3">
                          <div className="flex-1 px-4 py-3">
                            <label className="sr-only">Message</label>
                            <textarea
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              placeholder="Ask ONYX Tutor... (e.g., Explain recursion visually)"
                              className="w-full resize-none bg-transparent text-white/95 placeholder:text-white/40 outline-none leading-6"
                              rows={2}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  send(draft);
                                }
                              }}
                            />

                            <div className="mt-2 flex items-center justify-between">
                              <div className="text-[11px] text-white/50">
                                {draft.length ? "Signal locked" : "Neural focus idle"}
                              </div>
                              <div className="text-[11px] text-white/45">
                                Press <span className="text-white/70 font-semibold">Enter</span> to send
                              </div>
                            </div>
                          </div>

                          <div className="pb-3 pr-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setListening((v) => !v);
                              }}
                              className={
                                "h-10 w-10 rounded-2xl border backdrop-blur-xl grid place-items-center transition-colors " +
                                (listening
                                  ? "border-cyan-300/25 bg-cyan-300/10 shadow-[0_0_60px_rgba(34,211,238,0.14)]"
                                  : "border-white/10 bg-white/5 hover:bg-white/10")
                              }
                              aria-label="Voice input"
                            >
                              <Mic className={"h-5 w-5 " + (listening ? "text-cyan-300" : "text-white/75")} />
                            </button>

                            <motion.button
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.99 }}
                              onClick={() => send(draft)}
                              disabled={!draft.trim() || isThinking}
                              className={
                                "h-10 w-12 rounded-2xl border border-white/12 bg-white/5 backdrop-blur-xl grid place-items-center " +
                                (draft.trim() && !isThinking
                                  ? "shadow-[0_0_38px_rgba(34,211,238,0.14)] hover:bg-white/10"
                                  : "opacity-60 cursor-not-allowed")
                              }
                              aria-label="Send"
                            >
                              <Send className="h-5 w-5 text-white/90" />
                            </motion.button>
                          </div>
                        </div>
                      </div>

                      {/* Prompt suggestions */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {suggestions.map((s) => (
                          <PromptChip
                            key={s.text}
                            text={s.text}
                            accent={s.accent}
                            onClick={() => send(s.text)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="sticky top-24 overflow-hidden rounded-[22px] border border-white/10 bg-black/20 backdrop-blur-xl p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white/90">Learning pulse</div>
                        <div className="text-[11px] text-white/60">Current operating rhythm</div>
                      </div>
                      <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.55)]" />
                    </div>

                    <div className="mt-5 space-y-4">
                      <div className="rounded-[18px] border border-white/10 bg-white/5 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">Mastery</div>
                        <div className="mt-2 text-2xl font-semibold text-white/95">72%</div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                          <div className="h-2 w-[72%] rounded-full bg-cyan-300" />
                        </div>
                      </div>

                      <div className="rounded-[18px] border border-white/10 bg-white/5 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">Session pace</div>
                        <div className="mt-2 text-lg font-semibold text-white/95">1.2×</div>
                        <div className="mt-2 text-[11px] text-white/60">Adaptive pace for concise learning bursts.</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-white/10 bg-black/20 backdrop-blur-xl p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white/90">Recent sessions</div>
                        <div className="text-[11px] text-white/60">Quick access to recent prompts</div>
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300">Live</div>
                    </div>
                    <div className="mt-4 space-y-3">
                      {recentTopics.length ? (
                        recentTopics.map((item) => (
                          <div key={item.id} className="rounded-[18px] border border-white/10 bg-white/5 p-3 text-sm text-white/85">
                            <div className="font-semibold text-white/90 line-clamp-1">{item.content}</div>
                            <div className="mt-1 text-[11px] text-white/50">User thread</div>
                          </div>
                        ))
                      ) : (
                        <div className="rounded-[18px] border border-white/10 bg-white/5 p-3 text-sm text-white/60">
                          No session history yet. Send a prompt to begin your intelligent thread.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-white/10 bg-black/20 backdrop-blur-xl p-4 sm:p-5">
                    <div className="text-sm font-semibold text-white/90">Quick actions</div>
                    <div className="mt-4 grid gap-2">
                      {quickActions.map((action) => (
                        <motion.button
                          key={action}
                          type="button"
                          onClick={() => send(action)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full rounded-[18px] border border-white/10 bg-white/5 px-3 py-3 text-left text-sm text-white/85 hover:bg-white/8 transition-colors"
                        >
                          {action}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Cinematic holographic reflections */}
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-[220px] w-[420px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.20),transparent_65%)] blur-2xl opacity-70" />
              <div className="pointer-events-none absolute -bottom-14 -right-8 h-[260px] w-[420px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(167,139,250,0.18),transparent_65%)] blur-2xl opacity-60" />
            </div>
          </div>
        </FuturisticCard>
      </div>
    </div>
  );
}


