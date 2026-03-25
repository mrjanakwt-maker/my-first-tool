"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-2">SummarizeAI</h1>
      <p className="text-gray-400 text-lg mb-8">
        Paste any text and get an instant AI-powered summary
      </p>
      <textarea
        className="w-full max-w-2xl h-48 p-4 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500 resize-none"
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="mt-4 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
        onClick={() => setSummary("Summary will appear here. We will connect the real AI tomorrow!")}
      >
        Summarize
      </button>
      {summary && (
        <div className="mt-6 w-full max-w-2xl p-4 bg-gray-700 rounded-lg border border-gray-600">
          <p className="text-sm text-gray-400 mb-2">Summary:</p>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
