"use client";

import React, { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = () => {
    // Placeholder functionality
    setSummary("Summary will appear here");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-200 flex flex-col items-center px-4">
      <header className="w-full max-w-2xl text-center mt-24 mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          SummarizeAI
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-medium">
          Paste any text and get an instant AI-powered summary
        </p>
      </header>
      <section className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-xl flex flex-col gap-6">
        <label
          htmlFor="inputText"
          className="block text-gray-700 font-semibold text-lg mb-2"
        >
          Your Text
        </label>
        <textarea
          id="inputText"
          className="w-full min-h-[160px] md:min-h-[200px] rounded-lg border border-gray-300 p-4 text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-vertical transition"
          placeholder="Paste or write your text here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="w-full py-3 px-6 rounded-lg bg-blue-600 text-white text-lg font-semibold shadow-md hover:bg-blue-700 disabled:bg-blue-300 transition"
          onClick={handleSummarize}
          disabled={input.trim().length === 0}
        >
          Summarize
        </button>
        <div className="min-h-[56px] mt-2 bg-slate-50 border border-dashed border-gray-200 rounded-lg p-4 flex items-center text-gray-700 text-base">
          {summary ? (
            <span>{summary}</span>
          ) : (
            <span className="text-gray-400">Summary will appear here</span>
          )}
        </div>
      </section>
      <footer className="mt-16 text-sm text-gray-400 text-center">
        &copy; {new Date().getFullYear()} SummarizeAI. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </main>
  );
}