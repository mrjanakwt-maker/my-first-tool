"use client";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import Link from "next/link";

export default function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const FREE_LIMIT = 5;

  useEffect(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem("summarize_usage");
    if (stored) {
      const data = JSON.parse(stored);
      if (data.date === today) {
        setUsageCount(data.count);
      } else {
        localStorage.setItem(
          "summarize_usage",
          JSON.stringify({ date: today, count: 0 })
        );
      }
    } else {
      localStorage.setItem(
        "summarize_usage",
        JSON.stringify({ date: today, count: 0 })
      );
    }
  }, []);

  const handleSummarize = async () => {
    if (!text.trim()) return;

    if (usageCount >= FREE_LIMIT) {
      setShowUpgrade(true);
      return;
    }

    setLoading(true);
    setSummary("");
    setShowUpgrade(false);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (data.error) {
        setSummary("Error: " + data.error);
      } else {
        setSummary(data.summary);
        const newCount = usageCount + 1;
        setUsageCount(newCount);
        const today = new Date().toDateString();
        localStorage.setItem(
          "summarize_usage",
          JSON.stringify({ date: today, count: newCount })
        );
      }
    } catch {
      setSummary("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setCharCount(e.target.value.length);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Google Font */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=Space+Mono:wght@400;700&display=swap');

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .fade-in { animation: fadeInUp 0.6s ease-out forwards; }
        .fade-in-delay-1 { animation: fadeInUp 0.6s ease-out 0.1s forwards; opacity: 0; }
        .fade-in-delay-2 { animation: fadeInUp 0.6s ease-out 0.2s forwards; opacity: 0; }
        .fade-in-delay-3 { animation: fadeInUp 0.6s ease-out 0.3s forwards; opacity: 0; }
        .fade-in-delay-4 { animation: fadeInUp 0.6s ease-out 0.4s forwards; opacity: 0; }
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          animation: pulse-glow 4s ease-in-out infinite;
        }
        .shimmer-btn {
          background: linear-gradient(90deg, #6366f1, #8b5cf6, #a78bfa, #8b5cf6, #6366f1);
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* Nav */}
      <nav className="fade-in relative z-10 flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-bold">S</div>
          <span className="text-lg font-semibold tracking-tight">SummarizeAI</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-500 hidden sm:block" style={{ fontFamily: "'Space Mono', monospace" }}>
            {usageCount}/{FREE_LIMIT} free today
          </span>
          <button
            onClick={() => setShowUpgrade(true)}
            className="text-sm px-4 py-2 rounded-full border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 transition-all duration-300"
          >
            Upgrade to Pro
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="glow-orb w-[400px] h-[400px] bg-indigo-600/20 -top-48 -left-48" style={{ position: 'absolute' }}></div>
        <div className="glow-orb w-[300px] h-[300px] bg-violet-600/15 top-20 -right-32" style={{ position: 'absolute' }}></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-16 pb-8 text-center">
          <div className="fade-in-delay-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-6" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Powered by Claude AI
          </div>
          <h1 className="fade-in-delay-2 text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-4">
            Summarize anything<br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              in seconds
            </span>
          </h1>
          <p className="fade-in-delay-3 text-zinc-400 text-lg md:text-xl max-w-xl mx-auto mb-4">
            Paste articles, papers, emails, or documents. Get clean, structured summaries instantly.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="fade-in-delay-4 flex justify-center gap-8 md:gap-16 py-6 border-y border-white/5 mb-10">
        {[
          ["10K+", "Summaries generated"],
          ["5 sec", "Average speed"],
          ["50+", "Languages supported"],
        ].map(([num, label]) => (
          <div key={label} className="text-center">
            <div className="text-xl md:text-2xl font-bold text-white" style={{ fontFamily: "'Space Mono', monospace" }}>{num}</div>
            <div className="text-xs text-zinc-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Main Tool */}
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {/* Input */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-violet-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
          <div className="relative bg-[#12121a] rounded-2xl border border-white/5 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
              <span className="text-xs text-zinc-500" style={{ fontFamily: "'Space Mono', monospace" }}>Input text</span>
              <span className="text-xs text-zinc-600" style={{ fontFamily: "'Space Mono', monospace" }}>
                {charCount.toLocaleString()} chars
              </span>
            </div>
            <textarea
              className="w-full h-52 p-5 bg-transparent text-zinc-200 text-[15px] leading-relaxed focus:outline-none resize-none placeholder:text-zinc-600"
              placeholder="Paste your article, email, paper, or any text here..."
              value={text}
              onChange={handleTextChange}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        </div>

        {/* Button */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className={`
              relative px-8 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300
              ${loading
                ? "bg-indigo-600/50 text-indigo-200 cursor-wait"
                : text.trim()
                  ? "shimmer-btn text-white hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0"
                  : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              }
            `}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Summarizing
              </span>
            ) : (
              "Summarize"
            )}
          </button>
          {text.trim() && !loading && (
            <button
              onClick={() => { setText(""); setCharCount(0); setSummary(""); setShowUpgrade(false); }}
              className="px-4 py-3.5 rounded-xl text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-all text-sm"
            >
              Clear
            </button>
          )}
        </div>

        {/* Usage indicator */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: FREE_LIMIT }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i < usageCount ? "bg-indigo-500" : "bg-zinc-700"
                }`}
              />
            ))}
            <span className="text-xs text-zinc-600 ml-2" style={{ fontFamily: "'Space Mono', monospace" }}>
              {FREE_LIMIT - usageCount} left today
            </span>
          </div>
        </div>

        {/* Upgrade Banner */}
        {showUpgrade && (
          <div className="mt-8 relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-90"></div>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] opacity-50"></div>
            <div className="relative z-10 p-8 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <h2 className="text-2xl font-bold mb-2">Go unlimited</h2>
              <p className="text-indigo-100 mb-6 max-w-md mx-auto">
                You have used your {FREE_LIMIT} free summaries for today. Upgrade to Pro for unlimited summaries, priority processing, and longer inputs.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-all hover:shadow-lg hover:shadow-white/20 hover:-translate-y-0.5"
              >
                Upgrade to Pro — $9/mo
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <p className="text-indigo-200/60 text-xs mt-4">Cancel anytime. Free summaries reset daily.</p>
            </div>
          </div>
        )}

        {/* Summary Output */}
        {summary && (
          <div className="mt-8">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl blur-sm"></div>
              <div className="relative bg-[#12121a] rounded-2xl border border-emerald-500/10 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span className="text-xs text-zinc-500" style={{ fontFamily: "'Space Mono', monospace" }}>Summary</span>
                  </div>
                  <button
                    onClick={() => navigator.clipboard.writeText(summary)}
                    className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors flex items-center gap-1"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                    Copy
                  </button>
                </div>
                <div className="p-5 text-zinc-300 text-[15px] leading-relaxed">
                  <div className="prose prose-invert prose-sm max-w-none prose-p:text-zinc-300 prose-strong:text-white prose-li:text-zinc-300">
                    <ReactMarkdown>{summary}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: "⚡",
              title: "Lightning fast",
              desc: "Get summaries in under 5 seconds, powered by advanced AI.",
            },
            {
              icon: "🎯",
              title: "Key points extracted",
              desc: "AI identifies the most important information automatically.",
            },
            {
              icon: "🔒",
              title: "Private and secure",
              desc: "Your text is never stored. Processed and forgotten.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/20 transition-all duration-300"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Use cases */}
        <div className="mt-16 text-center">
          <h2 className="text-xl font-bold mb-6">Built for everyone</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Students", "Researchers", "Journalists", "Developers",
              "Marketers", "Lawyers", "Writers", "Business owners"
            ].map((role) => (
              <span
                key={role}
                className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 text-zinc-400 text-sm hover:border-indigo-500/30 hover:text-indigo-400 transition-all duration-300 cursor-default"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-[10px] font-bold">S</div>
              <span className="text-sm text-zinc-500">SummarizeAI</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/refund" className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
          <div className="text-center mt-6 text-xs text-zinc-700" style={{ fontFamily: "'Space Mono', monospace" }}>
            &copy; 2026 SummarizeAI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}