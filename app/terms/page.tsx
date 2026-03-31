"use client";
import Link from "next/link";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
      <nav className="max-w-3xl mx-auto mb-16">
        <Link href="/" className="text-indigo-400 text-sm hover:underline">&larr; Back to SummarizeAI</Link>
      </nav>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Terms &amp; Conditions</h1>
        <p className="text-zinc-500 text-sm mb-12">Effective date: March 27, 2026 | Last updated: March 27, 2026</p>
        <div className="space-y-8 text-zinc-300 leading-relaxed text-[15px]">

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">1. Agreement to terms</h2>
            <p>These Terms and Conditions (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;User,&quot; &quot;you,&quot; or &quot;your&quot;) and [Your LLC Name] LLC, a Wyoming limited liability company (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), governing your access to and use of the SummarizeAI website and AI-powered text summarization service (collectively, the &quot;Service&quot;). By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms, as well as our Privacy Policy and Refund Policy, which are incorporated herein by reference. If you do not agree, you must not access or use the Service.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">2. Eligibility</h2>
            <p>You must be at least 13 years of age (or 16 in the EEA) to use the Service. By using the Service, you represent and warrant that you meet the applicable age requirement and have the legal capacity to enter into these Terms. If you are using the Service on behalf of an organization, you represent that you have authority to bind that organization to these Terms.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">3. Description of service</h2>
            <p>SummarizeAI provides an AI-powered text summarization tool that generates condensed versions of user-submitted text. The Service uses third-party artificial intelligence technology (Anthropic Claude API) to process and summarize text. The quality, accuracy, and completeness of summaries depend on the input text and the capabilities of the underlying AI technology.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">4. Service tiers</h2>
            <p className="mb-2"><span className="text-white font-medium">Free tier:</span> Users may generate up to 5 summaries per calendar day at no cost. Daily usage resets at midnight based on your local device time. We reserve the right to modify, reduce, or discontinue the free tier at any time without prior notice.</p>
            <p><span className="text-white font-medium">Pro tier:</span> Paid subscribers receive unlimited summaries, priority processing, and extended input length. The Pro tier is offered as a monthly subscription at the price displayed at checkout (currently $9.00 USD per month). Pricing is subject to change with 30 days notice to existing subscribers.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">5. Subscription, billing, and cancellation</h2>
            <p className="mb-2">Pro subscriptions are billed on a recurring monthly basis. By subscribing, you authorize us to charge your designated payment method on each billing cycle. Your subscription automatically renews at the end of each billing period unless you cancel before the renewal date.</p>
            <p className="mb-2">You may cancel your subscription at any time. Upon cancellation, you will retain access to Pro features until the end of your current paid billing period. No further charges will be made after cancellation.</p>
            <p>All payments are processed by Stripe, Inc., a PCI DSS Level 1 certified payment processor. We do not directly handle or store your credit card information. All billing disputes should first be directed to support@summarizeai.com before initiating a chargeback with your payment provider.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">6. Refunds</h2>
            <p>Our refund policy is set forth in our separate Refund Policy page, which is incorporated into these Terms by reference. In summary, we offer a 7-day money-back guarantee on initial Pro subscriptions. Please review the full Refund Policy for details.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">7. Acceptable use</h2>
            <p className="mb-3">You agree to use the Service only for lawful purposes and in accordance with these Terms. You shall NOT:</p>
            <p className="mb-1">Submit content that is illegal, threatening, defamatory, obscene, or otherwise objectionable.</p>
            <p className="mb-1">Submit content that infringes any third party&#39;s intellectual property, privacy, or other proprietary rights.</p>
            <p className="mb-1">Use the Service to generate content for illegal activities or to cause harm to others.</p>
            <p className="mb-1">Attempt to reverse-engineer, decompile, disassemble, or extract the underlying AI models or algorithms.</p>
            <p className="mb-1">Use automated scripts, bots, or crawlers to access the Service in a manner that exceeds reasonable human usage.</p>
            <p className="mb-1">Circumvent or attempt to circumvent usage limits, authentication, or security measures.</p>
            <p className="mb-1">Resell, sublicense, or commercially redistribute the Service or its output at scale without written permission.</p>
            <p className="mb-1">Transmit malware, viruses, or other harmful code through the Service.</p>
            <p className="mt-3">Violation of these rules may result in immediate suspension or termination of your account without refund.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">8. Intellectual property</h2>
            <p className="mb-2"><span className="text-white font-medium">Your content:</span> You retain all ownership rights to the original text you submit to the Service. By submitting text, you grant us a limited, temporary license to process it solely for the purpose of generating your summary. This license terminates immediately upon delivery of the summary.</p>
            <p className="mb-2"><span className="text-white font-medium">Generated summaries:</span> Summaries generated by the Service are provided for your personal and commercial use. You may use, modify, and distribute summaries as you see fit. We do not claim ownership of generated summaries.</p>
            <p><span className="text-white font-medium">Our property:</span> The SummarizeAI name, logo, website design, source code, and underlying technology are the exclusive property of [Your LLC Name] LLC and are protected by applicable intellectual property laws. You may not copy, modify, distribute, or create derivative works of our property without written permission.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">9. Disclaimer of warranties</h2>
            <p>THE SERVICE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. WE SPECIFICALLY DISCLAIM ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. We do not warrant that: the Service will be uninterrupted, error-free, or secure; summaries will be accurate, complete, or reliable; the Service will meet your specific requirements; or any defects will be corrected. AI-generated summaries may contain errors, omissions, or inaccuracies. You are solely responsible for reviewing and verifying all summaries before use, especially in academic, legal, medical, financial, or other critical applications.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">10. Limitation of liability</h2>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL [YOUR LLC NAME] LLC, ITS OFFICERS, DIRECTORS, MEMBERS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, GOODWILL, USE, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR IN CONNECTION WITH: (A) YOUR USE OF OR INABILITY TO USE THE SERVICE; (B) ANY ERRORS OR INACCURACIES IN SUMMARIES; (C) UNAUTHORIZED ACCESS TO YOUR ACCOUNT; OR (D) ANY THIRD-PARTY CONTENT OR CONDUCT. OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING FROM THE SERVICE SHALL NOT EXCEED THE GREATER OF (I) THE AMOUNT YOU PAID US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR (II) ONE HUNDRED DOLLARS ($100 USD).</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">11. Indemnification</h2>
            <p>You agree to indemnify, defend, and hold harmless [Your LLC Name] LLC and its officers, directors, members, employees, and agents from any claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys&#39; fees) arising from: your use of the Service, your violation of these Terms, your violation of any third-party rights, or the content you submit to the Service.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">12. Service modifications and termination</h2>
            <p className="mb-2">We reserve the right to modify, suspend, or discontinue any part of the Service at any time, with or without notice. We will make reasonable efforts to notify paid subscribers of material changes.</p>
            <p>We may terminate or suspend your access to the Service immediately, without prior notice, for any reason, including breach of these Terms. Upon termination, your right to use the Service ceases immediately. Provisions that by their nature should survive termination shall survive, including intellectual property, disclaimers, limitation of liability, and indemnification.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">13. Dispute resolution</h2>
            <p>Any disputes arising from these Terms or the Service shall first be attempted to be resolved through good-faith negotiation. If resolution cannot be reached within 30 days, the dispute shall be resolved through binding arbitration administered by the American Arbitration Association (AAA) under its Commercial Arbitration Rules. The arbitration shall be conducted in the State of Wyoming. The arbitrator&#39;s decision shall be final and binding. You agree to waive any right to participate in a class action lawsuit or class-wide arbitration.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">14. Governing law</h2>
            <p>These Terms shall be governed by and construed in accordance with the laws of the State of Wyoming, United States, without regard to its conflict of law provisions. Any legal action not subject to arbitration shall be brought exclusively in the state or federal courts located in Wyoming.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">15. Severability</h2>
            <p>If any provision of these Terms is held to be unenforceable or invalid, that provision shall be modified to the minimum extent necessary to make it enforceable, and the remaining provisions shall continue in full force and effect.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">16. Entire agreement</h2>
            <p>These Terms, together with the Privacy Policy and Refund Policy, constitute the entire agreement between you and [Your LLC Name] LLC regarding the Service and supersede all prior agreements and understandings.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">17. Changes to terms</h2>
            <p>We reserve the right to modify these Terms at any time. Material changes will be communicated by posting updated Terms on this page and updating the effective date. For paid subscribers, we will provide at least 30 days notice of material changes. Your continued use of the Service after changes constitutes acceptance of the revised Terms.</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">18. Contact</h2>
            <p>For questions about these Terms, contact us at:</p>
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
