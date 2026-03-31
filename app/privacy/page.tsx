"use client";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
      <nav className="max-w-3xl mx-auto mb-16">
        <Link href="/" className="text-indigo-400 text-sm hover:underline">&larr; Back to SummarizeAI</Link>
      </nav>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-zinc-500 text-sm mb-12">Effective date: March 27, 2026 | Last updated: March 27, 2026</p>
        <div className="space-y-8 text-zinc-300 leading-relaxed text-[15px]">

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">1. Who we are</h2>
            <p>SummarizeAI is operated by [Your LLC Name] LLC, a Wyoming limited liability company (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). This Privacy Policy describes how we collect, use, disclose, and protect your personal information when you access or use our website and AI-powered text summarization service (collectively, the &quot;Service&quot;). By using the Service, you consent to the practices described in this policy. If you do not agree, please discontinue use of the Service.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">2. Information we collect</h2>
            <p className="mb-3">We collect the following categories of information:</p>
            <p className="mb-2"><span className="text-white font-medium">a) Information you provide directly:</span> Email address when creating an account or subscribing to our Pro plan. Payment information (credit card number, billing address) when purchasing a subscription — this is collected and processed directly by our third-party payment processor (Stripe, Inc.) and we never receive, store, or have access to your full credit card number.</p>
            <p className="mb-2"><span className="text-white font-medium">b) Information collected automatically:</span> IP address, browser type, device information, and operating system. Pages visited, features used, and time spent on the Service. Daily usage counts (number of summaries generated) stored locally on your device via browser localStorage.</p>
            <p className="mb-2"><span className="text-white font-medium">c) Text content you submit:</span> Text you paste into the Service for summarization is transmitted to our AI processing provider (Anthropic, PBC) solely for the purpose of generating your summary. We do not store, log, cache, or retain any text you submit. Text is processed in real-time and is not accessible to us after the summary is delivered. We have no ability to retrieve previously submitted text.</p>
            <p><span className="text-white font-medium">d) Information we do NOT collect:</span> We do not collect your name (unless you voluntarily provide it), phone number, social security number, government ID, precise geolocation, or any biometric data.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">3. How we use your information</h2>
            <p className="mb-3">We use collected information for the following purposes:</p>
            <p className="mb-1">To provide, operate, and maintain the Service.</p>
            <p className="mb-1">To process subscription payments and manage your account.</p>
            <p className="mb-1">To send transactional communications (payment confirmations, account changes, service updates).</p>
            <p className="mb-1">To monitor and analyze usage patterns to improve the Service.</p>
            <p className="mb-1">To detect, prevent, and address fraud, abuse, or technical issues.</p>
            <p className="mb-1">To comply with applicable legal obligations.</p>
            <p className="mt-3">We do NOT use your information for: selling or renting to third parties, targeted advertising, profiling for automated decision-making, or any purpose unrelated to the Service.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">4. Legal basis for processing (for EEA/UK users)</h2>
            <p>If you are located in the European Economic Area (EEA) or the United Kingdom, we process your personal data on the following legal bases: performance of a contract (to provide the Service you requested), legitimate interests (to improve and secure the Service), consent (where you have given explicit consent, which you may withdraw at any time), and legal obligation (to comply with applicable laws).</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">5. Information sharing and disclosure</h2>
            <p className="mb-3">We do not sell your personal information. We may share information with the following categories of third parties, solely as necessary to operate the Service:</p>
            <p className="mb-2"><span className="text-white font-medium">Payment processors:</span> Stripe, Inc. processes your payment information under their own privacy policy (stripe.com/privacy). We share only the minimum information required to process transactions.</p>
            <p className="mb-2"><span className="text-white font-medium">AI processing provider:</span> Anthropic, PBC processes text you submit for summarization under their usage policy (anthropic.com/policies). Text is sent via encrypted connection and is not stored by Anthropic for model training purposes when accessed via their API.</p>
            <p className="mb-2"><span className="text-white font-medium">Hosting provider:</span> Vercel, Inc. hosts our website and may process server logs containing IP addresses.</p>
            <p><span className="text-white font-medium">Legal requirements:</span> We may disclose information if required by law, regulation, legal process, or governmental request, or to protect our rights, privacy, safety, or property.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">6. Data security</h2>
            <p>We implement commercially reasonable security measures to protect your information, including: encryption of data in transit using TLS/SSL, secure payment processing through PCI DSS-compliant providers, access controls limiting who can access personal data, and regular review of our security practices. However, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security and are not responsible for unauthorized access resulting from circumstances beyond our reasonable control.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">7. Cookies and local storage</h2>
            <p>We use browser localStorage (not cookies) to store your daily usage count on your device. This data never leaves your device and is not transmitted to our servers. We may use strictly necessary cookies for authentication if you have a Pro account. We do not use advertising cookies, tracking cookies, or third-party analytics cookies.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">8. Data retention</h2>
            <p>Account information is retained for as long as your account remains active. Payment records are retained as required by applicable tax and financial regulations (typically 7 years). Upon account deletion request, we will delete your personal data within 30 days, except where retention is required by law. Text submitted for summarization is never stored and cannot be retrieved.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">9. Your rights</h2>
            <p className="mb-3">Depending on your location, you may have the following rights regarding your personal data:</p>
            <p className="mb-1"><span className="text-white font-medium">Right to access:</span> Request a copy of the personal data we hold about you.</p>
            <p className="mb-1"><span className="text-white font-medium">Right to rectification:</span> Request correction of inaccurate or incomplete data.</p>
            <p className="mb-1"><span className="text-white font-medium">Right to erasure:</span> Request deletion of your personal data (&quot;right to be forgotten&quot;).</p>
            <p className="mb-1"><span className="text-white font-medium">Right to restrict processing:</span> Request that we limit how we use your data.</p>
            <p className="mb-1"><span className="text-white font-medium">Right to data portability:</span> Request your data in a structured, machine-readable format.</p>
            <p className="mb-1"><span className="text-white font-medium">Right to object:</span> Object to processing based on legitimate interests.</p>
            <p className="mb-1"><span className="text-white font-medium">Right to withdraw consent:</span> Where processing is based on consent, withdraw it at any time.</p>
            <p className="mt-3">To exercise any of these rights, email us at support@summarizeai.com. We will respond within 30 days. We will not discriminate against you for exercising your privacy rights.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">10. International data transfers</h2>
            <p>Our Service is hosted in the United States. If you access the Service from outside the United States, your information may be transferred to and processed in the United States or other countries where our service providers operate. By using the Service, you consent to such transfers. We ensure appropriate safeguards are in place for international data transfers in compliance with applicable data protection laws.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">11. California residents (CCPA)</h2>
            <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including: the right to know what personal information we collect, the right to delete your personal information, the right to opt-out of the sale of personal information (we do not sell personal information), and the right to non-discrimination for exercising your rights. To exercise these rights, contact support@summarizeai.com.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">12. Children&#39;s privacy</h2>
            <p>The Service is not directed to individuals under the age of 13 (or 16 in the EEA). We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will promptly delete it. If you believe a child has provided us with personal information, please contact us immediately.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">13. Changes to this policy</h2>
            <p>We may update this Privacy Policy from time to time. Material changes will be communicated by posting the updated policy on this page with a new &quot;Last updated&quot; date, and where required by law, by email notification. Your continued use of the Service after changes constitutes acceptance of the updated policy. We encourage you to review this page periodically.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">14. Contact us</h2>
            <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, contact us at:</p>
            <p className="mt-2 text-white">Email: support@summarizeai.com</p>
            <p className="text-white">[Your LLC Name] LLC</p>
            <p className="text-white">Wyoming, United States</p>
          </div>

        </div>
      </div>
      <footer className="border-t border-white/5 py-8 px-6 mt-16">
        <div className="max-w-3xl mx-auto text-center">
          <Link href="/" className="text-sm text-zinc-500 hover:text-indigo-400 transition-colors">&larr; Back to SummarizeAI</Link>
        </div>
      </footer>
    </div>
  );
}
