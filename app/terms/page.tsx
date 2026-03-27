"use client";
import Link from "next/link";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
      <nav className="max-w-3xl mx-auto mb-16">
        <Link href="/" className="text-indigo-400 text-sm hover:underline">&larr; Back to SummarizeAI</Link>
      </nav>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Terms and Conditions</h1>
        <p className="text-zinc-500 text-sm mb-12">Effective date: March 27, 2026 | Last updated: March 27, 2026</p>
        <div className="space-y-8 text-zinc-300 leading-relaxed text-[15px]">
          <div><h2 className="text-lg font-semibold text-white mb-3">1. Agreement to terms</h2><p>These Terms constitute a legally binding agreement between you and [Your LLC Name] LLC, a Wyoming limited liability company, governing your use of SummarizeAI (the &quot;Service&quot;). By using the Service, you agree to these Terms, our Privacy Policy, and our Refund Policy. If you do not agree, do not use the Service.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">2. Eligibility</h2><p>You must be at least 13 years old (16 in the EEA) and have legal capacity to agree to these Terms. If using on behalf of an organization, you represent authority to bind that organization.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">3. Service description</h2><p>SummarizeAI uses third-party AI technology (Anthropic Claude API) to generate text summaries. Quality depends on input text and AI capabilities.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">4. Service tiers</h2><p><span className="text-white font-medium">Free:</span> Up to 5 summaries per day, resetting at midnight. We may modify the free tier at any time. <span className="text-white font-medium">Pro ($9/month):</span> Unlimited summaries, priority processing, extended input length. Pricing subject to change with 30 days notice to subscribers.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">5. Billing and cancellation</h2><p>Pro subscriptions are billed monthly and auto-renew. Cancel anytime to stop future charges — you keep access until the billing period ends. Payments are processed by Stripe, Inc. We do not store credit card information. Contact support@summarizeai.com before initiating chargebacks.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">6. Refunds</h2><p>See our separate Refund Policy, incorporated herein by reference. We offer a 7-day money-back guarantee on initial subscriptions.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">7. Acceptable use</h2><p>You shall NOT: submit illegal, threatening, or infringing content; reverse-engineer or extract AI models; use bots or automated scripts exceeding reasonable usage; circumvent usage limits or security; resell the Service at scale without permission; or trsmit malware. Violations may result in immediate termination without refund.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">8. Intellectual property</h2><p><span className="text-white font-medium">Your content:</span> You retain ownership of submitted text. You grant us a temporary license to process it for summarization only. <span className="text-white font-medium">Summaries:</span> Generated summaries are yours to use commercially. <span className="text-white font-medium">Our property:</span> The SummarizeAI brand, code, and technology are our exclusive property.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">9. Disclaimer of warranties</h2><p className="uppercase text-xs tracking-wide">THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND. WE DO NOT WARRANT ACCURACY, COMPLETENESS, OR RELIABILITY OF SUMMARIES. AI OUTPUT MAY CONTAIN ERRORS. YOU ARE RESPONSIBLE FOR REVIEWING ALL SUMMARIES BEFORE USE IN CRITICAL APPLICATIONS.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">10. Limitation of liability</h2><p className="uppercase text-xs tracking-wide">TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE GREATER OF THE AMOUNT YOU PAID US IN THE PRECEDING 12 MONTHS OR $100 USD.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">11. Indemnification</h2><p>You agree to indemnify and hold harmless [Your LLC Name] LLC from claims arising from your use of the Service, violation of these Terms, or infringement of third-party rights.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">12. Termination</h2><p>We may suspend or terminate access at any time for Terms violations. Upon termination, your right to use the Service ceases. Provisions that should survive termination will survive.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">13. Dispute resolution</h2><p>Disputes shall first be attempted through good-faith negotiation (30 days), then resolved by binding arbitration under AAA Commercial Rules in Wyoming. You waive the right to class action or class arbitration.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">14. Governing law</h2><p>These Terms are governed by the laws of Wyoming, United States, without regard to conflict of law provisions.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">15. Severability</h2><p>If any provision is unenforceable, it shall be modified minimally and remaining provisions continue in full force.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">16. Entire agreement</h2><p>These Terms, Privacy Policy, and Refund Policy constitute the entire agreement and supersede all prior agreements.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">17. Changes</h2><p>We may modify these Terms at any time. Paid subscribers receive 30 days notice of material changes. Continued use constitutes acceptance.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">18. Contact</h2><p>Email: support@summarizeai.com</p><p>[Your LLC Name] LLC, Wyoming, United States</p></div>
        </div>
      </div>
      <footer className="border-t border-white/5 py-8 px-6 mt-16"><div className="max-w-3xl mx-auto text-center"><Link href="/" className="text-sm text-zinc-500 hover:text-indigo-400 transition-colors">&larr; Back to SummarizeAI</Link></div></footer>
    </div>
  );
}
