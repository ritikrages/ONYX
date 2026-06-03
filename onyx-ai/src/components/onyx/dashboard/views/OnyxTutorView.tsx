import React, { useEffect, useMemo, useRef, useState } from "react";
import { T } from "@/components/onyx/cinematic/T";
import { Orb } from "@/components/onyx/cinematic/Orb";

export function OnyxTutorView() {
  const [msgs, setMsgs] = useState<Array<{ role: "ai" | "user"; content: string }>>([
    {
      role: "ai",
      content:
        "Welcome back. I've analyzed your learning trajectory and prepared a personalized session. My neural systems are calibrated to your knowledge graph.\n\nWhat would you like to explore today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const RESPONSES = useMemo(
    () => [
      "Fascinating. Let me activate the relevant neural pathways in your knowledge graph.\n\nThis topic has three core pillars that your learning profile indicates you're ready to explore. The intersection of theory and application creates a rich opportunity here.\n\nShall I begin with the conceptual framework, or would you prefer real-world examples first?",
      "Excellent. Based on your progress data, you've already internalized several related concepts that will make this click immediately.\n\nThe key insight: think of it as a system where each component reinforces the others. Your recent work has primed you perfectly.\n\nWould you like a personalized learning path that builds on your existing knowledge base?",
      "I've cross-referenced your query against 10,000+ learning patterns. Here's what works best for learners at your level:\n\nStart with underlying mechanics, then layer complexity progressively. This builds durable understanding rather than surface memorization.\n\nLet me walk you through this step by step...",
    ],
    []
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = () => {
    if (!input.trim() || typing) return;
    const msg = input.trim();
    setInput("");
    setMsgs((p) => [...p, { role: "user", content: msg }]);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMsgs((p) => [...p, { role: "ai", content: RESPONSES[Math.floor(Math.random() * RESPONSES.length)] }]);
    }, 1400 + Math.random() * 800);
  };

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const SUGGS = [
    "Explain quantum entanglement",
    "Help with calculus proofs",
    "Teach me machine learning",
    "Philosophy of consciousness",
    "World War II strategy",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", fontFamily: T.fb }}>
      <div
        style={{
          padding: "18px 30px",
          borderBottom: `1px solid ${T.bdr}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          background: "rgba(0,0,0,.18)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Orb size={38} rings={false} float={false} />
          <div>
            <div style={{ fontFamily: T.fd, fontSize: 17, fontWeight: 700, color: T.txt }}>ONYX AI Tutor</div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.grn, boxShadow: "0 0 6px rgba(74,222,128,.7)" }} />
              <span style={{ fontSize: 11, color: T.grn }}>Online · Adaptive Mode Active</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["◁ Analysis", "⨁ Context", "◈ History"].map((b) => (
            <button
              key={b}
              style={{
                background: "rgba(255,255,255,.04)",
                border: `1px solid ${T.bdr}`,
                borderRadius: 8,
                color: T.mut,
                cursor: "pointer",
                fontSize: 12,
                padding: "6px 13px",
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "22px 30px" }}>
        {msgs.map((m, i) => (
          <div
            key={i}
            style={{
              marginBottom: 18,
              display: "flex",
              justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              animation: "fadeUp .3s ease",
            }}
          >
            {m.role === "ai" && (
              <div style={{ marginRight: 10, flexShrink: 0 }}>
                <Orb size={30} rings={false} float={false} />
              </div>
            )}
            <div
              style={{
                maxWidth: "68%",
                background: m.role === "ai" ? "rgba(255,255,255,.04)" : "rgba(99,102,241,.15)",
                border: `1px solid ${m.role === "ai" ? T.bdr : "rgba(99,102,241,.3)"}`,
                borderRadius: m.role === "ai" ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
                padding: "14px 18px",
              }}
            >
              <p style={{ fontSize: 14, color: T.txt, lineHeight: 1.65, whiteSpace: "pre-line", margin: 0 }}>{m.content}</p>
            </div>
          </div>
        ))}

        {typing && (
          <div style={{ marginBottom: 18, display: "flex", alignItems: "flex-end", gap: 10, animation: "fadeUp .3s ease" }}>
            <Orb size={30} rings={false} float={false} />
            <div
              style={{
                background: "rgba(255,255,255,.04)",
                border: `1px solid ${T.bdr}`,
                borderRadius: "4px 18px 18px 18px",
                padding: "14px 18px",
                display: "flex",
                gap: 4,
                alignItems: "center",
              }}
            >
              <div className="dot" />
              <div className="dot" />
              <div className="dot" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {msgs.length <= 1 && (
        <div style={{ padding: "0 30px 14px", display: "flex", gap: 8, flexWrap: "wrap", flexShrink: 0 }}>
          {SUGGS.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              style={{
                background: "rgba(255,255,255,.04)",
                border: `1px solid ${T.bdr}`,
                borderRadius: 100,
                color: T.txt2,
                cursor: "pointer",
                fontSize: 12,
                padding: "7px 14px",
                transition: "all .15s",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div style={{ padding: "14px 30px 22px", borderTop: `1px solid ${T.bdr}`, background: "rgba(0,0,0,.14)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            rows={1}
            placeholder="Ask ONYX anything..."
            style={{
              background: "rgba(255,255,255,.04)",
              border: `1px solid ${T.bdr}`,
              borderRadius: 14,
              color: T.txt,
              fontFamily: T.fb,
              fontSize: 15,
              outline: "none",
              padding: "14px 18px",
              resize: "none",
              transition: "border-color .2s",
              width: "100%",
            }}
          />
          <button
            onClick={send}
            style={{
              background: input.trim() ? T.grad : "rgba(255,255,255,.06)",
              border: "none",
              borderRadius: 12,
              color: input.trim() ? "#fff" : T.mut,
              cursor: "pointer",
              flexShrink: 0,
              fontSize: 20,
              height: 50,
              width: 50,
              transition: "all .2s",
            }}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

