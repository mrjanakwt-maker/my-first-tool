"use client";
import Link from "next/link";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
      <nav className="max-w-3xl mx-auto mb-16">
        <Link href="/" className="text-indigo-400 text-sm hover:underline">&larr; Back to SummarizeAI</Link>
      </nav>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Refund Policy</h1>
        <p className="text-zinc-500 text-sm mb-12">Effective date: March 27, 2026 | Last updated: March 27, 2026</p>
        <div className="space-y-8 text-zinc-300 leading-relaxed text-[15px]">
          <div><h2 className="text-lg font-semibold text-white mb-3">1. Overview</h2><p>This Refund Policy applies to SummarizeAI Pro subscriptions operated by [Your LLC Name] LLC. It is part of our Terms and Conditions. We are committed to fair, transparent refund practices.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">2. Free tier</h2><p>The free tier requires no payment and is not subject to this policy.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">3. 7-day money-back guarantee</h2><p>We offer a full refund within 7 calendar days of your initial Pro purchase, no questions asked. This applies only to the first billing cycle of a new subscription, not to renewals. Email support@summarizeai.com within the 7-day window to request.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">4. Refunds after 7 days</h2><p>After the 7-day period, refunds are considered case-by-case for: documented technical issues preventing use for a significant portion of the billing period, unauthorized charges or charges after valid cancellation, and billing errors where an incorrect amount was charged.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">5. Non-refundable situations</h2><p>Refunds are generally NOT issued for: dissatisfaction with AI summary quality (provided &quot;as is&quot; per our Terms), failure to cancel before renewal, non-use during a billing period, or change of mind after the 7-day guarantee without qualifying circumstances.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">6. Cancellation vs. refund</h2><p><span className="text-white font-medium">Cancellation</span> stops future charges but keeps Pro access until the billing period ends. <span className="text-white font-medium">Refund</span> returns payment for a billing period and may result in immediate Pro access revocation. These are separate actions.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">7. How to request a refund</h2><p>Email support@summarizeai.com with subject &quot;Refund Request,&quot; your account email, approximate charge date, and reason (optional). We acknowledge within 48 hours and process eligible refunds within 5-10 business days to the original payment method.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">8. Chargebacks</h2><p>Please contact us before initiating a chargeback with your bank. We resolve issues promptly. Chargebacks without prior contact may result in account suspension pending investigation.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">9. Abuse prevention</h2><p>We reserve the right to deny refunds and suspend accounts for abuse patterns including: repeated subscribe-and-refund cycles, extensive use followed by refund requests, or multiple accounts exploiting the 7-day guarantee.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">10. Changes</h2><p>We may update this policy. The version in effect at purchase time applies to that transaction. Changes are posted here with an updated date.</p></div>
          <div><h2 className="text-lg font-semibold text-white mb-3">11. Contact</h2><p>Email: support@summarizeai.com</p><p>[Your LLC Name] LLC, Wyoming, United States</p></div>
        </div>
      </div>
      <footer className="border-t border-white/5 py-8 px-6 mt-16"><div className="max-w-3xl mx-auto text-center"><Link href="/" className="text-sm text-zinc-500 hover:text-indigo-400 transition-colors">&larr; Back to SummarizeAI</Link></div></footer>
    </div>
  );
}
