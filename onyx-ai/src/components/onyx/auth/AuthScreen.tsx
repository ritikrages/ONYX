"use client";

import React, { useState } from "react";
import { T } from "@/components/onyx/cinematic/T";
import { Orb } from "@/components/onyx/cinematic/Orb";

export function AuthScreen({
  onContinue,
}: {
  onContinue: (payload: { mode: "signin" | "signup"; userName?: string }) => void;
}) {
  const [tab, setTab] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onContinue({
        mode: tab === "up" ? "signup" : "signin",
        userName: tab === "up" ? name : undefined,
      });
    }, 1300);
  };

  return (
    <div
      style={{
        background: T.bg,
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        fontFamily: T.fb,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "8%",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse,rgba(99,102,241,.055) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: "12%",
          width: 340,
          height: 340,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse,rgba(139,92,246,.04) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* LEFT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          position: "relative",
          borderRight: `1px solid ${T.bdr}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0.025,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: "rgba(180,200,255,.6)",
              animation: "scanMove 10s linear infinite",
            }}
          />
        </div>

        <div style={{ animation: "fadeUp .8s ease backwards" }}>
          <Orb size={220} />
        </div>

        <div
          style={{
            marginTop: 48,
            textAlign: "center",
            animation: "fadeUp .8s ease .2s backwards",
          }}
        >
          <h1
            style={{
              fontFamily: T.fd,
              fontSize: 44,
              fontWeight: 700,
              color: T.txt,
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            ONYX
          </h1>
          <p
            style={{
              fontFamily: T.fb,
              fontSize: 12,
              color: T.mut,
              letterSpacing: ".22em",
              textTransform: "uppercase",
              marginBottom: 30,
            }}
          >
            Learn · Evolve · Infinite
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {[['Neural Core', 'Active'], ['AI Tutor', 'Online'], ['Adaptive', 'Ready']].map(([l]) => (
              <div
                key={l}
                style={{
                  background: "rgba(255,255,255,.04)",
                  border: `1px solid ${T.bdr}`,
                  borderRadius: 100,
                  padding: "6px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: T.cyn,
                    boxShadow: "0 0 6px rgba(34,211,238,.85)",
                  }}
                />
                <span style={{ fontSize: 12, color: T.mut, letterSpacing: ".05em" }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 40,
            right: 40,
            animation: "fadeIn 1s ease .5s backwards",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
            {[['10K+', 'Learners'], ['98.2%', 'Accuracy'], ['∞', 'Potential']].map(([v, l]) => (
              <div key={l as string} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: T.fd, fontSize: 22, fontWeight: 700, color: T.txt, opacity: 0.82 }}>{v}</div>
                <div
                  style={{
                    fontFamily: T.fb,
                    fontSize: 11,
                    color: T.mut,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 60 }}>
        <div style={{ width: "100%", maxWidth: 400, animation: "fadeUp .6s ease .1s backwards" }}>
          <div
            style={{
              background: "rgba(255,255,255,.025)",
              border: `1px solid ${T.bdr}`,
              borderRadius: 24,
              padding: 40,
            }}
          >
            {/* Tabs */}
            <div style={{ display: "flex", background: "rgba(255,255,255,.04)", borderRadius: 12, padding: 4, marginBottom: 32 }}>
              {([['in', 'Sign In'], ['up', 'Create Account']] as const).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  style={{
                    flex: 1,
                    background: tab === k ? "rgba(99,102,241,.2)" : "transparent",
                    border: "none",
                    borderRadius: 9,
                    color: tab === k ? "#a5b4fc" : T.mut,
                    cursor: "pointer",
                    fontFamily: T.fb,
                    fontSize: 14,
                    fontWeight: tab === k ? 500 : 400,
                    padding: "10px 16px",
                    transition: "all .2s",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {tab === "up" && (
                <input
                  className="inp"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              )}
              <input className="inp" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input className="inp" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
            </div>

            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <button className="pbtn" onClick={submit}>
                {loading ? "✧  Initializing..." : tab === "in" ? "Enter ONYX →" : "Create Account →"}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "2px 0" }}>
                <div style={{ flex: 1, height: 1, background: T.bdr }} />
                <span style={{ fontSize: 12, color: T.mut }}>or</span>
                <div style={{ flex: 1, height: 1, background: T.bdr }} />
              </div>

              <button className="gbtn" onClick={submit}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.31a3.68 3.68 0 01-1.6 2.42v2h2.6C14.8 12.62 15.68 10.56 15.68 8.18z" fill="#4285F4" />
                    <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.14-2.52H.86v2.07A8 8 0 008 16z" fill="#34A853" />
                    <path d="M3.56 9.54A4.8 4.8 0 013.56 6.46V4.39H.86a8 8 0 000 7.22l2.7-2.07z" fill="#FBBC05" />
                    <path d="M8 3.2c1.22 0 2.31.42 3.17 1.24l2.38-2.38A8 8 0 00.86 4.39L3.56 6.46A4.79 4.79 0 018 3.2z" fill="#EA4335" />
                  </svg>
                  Continue with Google
                </span>
              </button>
            </div>

            <div
              onClick={submit}
              style={{
                marginTop: 22,
                padding: "13px 16px",
                background: "rgba(99,102,241,.06)",
                border: "1px solid rgba(99,102,241,.15)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: T.txt2, marginBottom: 2 }}>Institution Access</div>
                <div style={{ fontSize: 12, color: T.mut }}>SSO · Enterprise · Academic</div>
              </div>
              <span style={{ color: T.ind, fontSize: 18 }}>→</span>
            </div>
          </div>
          <p style={{ textAlign: "center", fontSize: 12, color: T.mut, marginTop: 20 }}>By entering ONYX, you agree to our Terms & Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}

