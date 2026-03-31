import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SummarizeAI — Summarize Any Text Instantly with AI",
  description: "Paste any article, paper, email, or document and get a clean, structured AI-powered summary in seconds. Free to use, no sign-up required.",
  keywords: "AI summarizer, text summarizer, summarize article, AI summary tool, free summarizer, ChatGPT summarizer, document summarizer, AI text summary",
  openGraph: {
    title: "SummarizeAI — Summarize Any Text Instantly with AI",
    description: "Paste any text and get a clean, structured summary in seconds. Powered by advanced AI.",
    url: "https://summarizeai.com",
    siteName: "SummarizeAI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SummarizeAI — Summarize Any Text Instantly with AI",
    description: "Paste any text and get a clean, structured summary in seconds. Powered anced AI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://summarizeai.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
