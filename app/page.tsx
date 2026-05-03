export default function Page() {
  const flags = [
    { icon: "⚠️", label: "Unlimited Revisions" },
    { icon: "🔴", label: "Unclear Scope" },
    { icon: "💸", label: "Bad Payment Terms" },
    { icon: "📄", label: "IP Ownership Issues" },
    { icon: "🔒", label: "Non-Compete Clauses" },
    { icon: "⏳", label: "Vague Deadlines" },
  ];

  const faqs = [
    {
      q: "What types of contracts can I scan?",
      a: "Any freelance or consulting contract in PDF or text format — service agreements, NDAs, work-for-hire, retainer contracts, and more."
    },
    {
      q: "How does the AI detect red flags?",
      a: "Our AI reads every clause and compares it against known problematic patterns: unlimited revisions, vague deliverables, unfair IP transfers, delayed payment terms, and more — then rates each issue by severity."
    },
    {
      q: "Is my contract data kept private?",
      a: "Yes. Contracts are processed in memory and never stored. Your sensitive documents stay confidential."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Contract Analysis
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Scan Contracts for{" "}
          <span className="text-[#58a6ff]">Dangerous Clauses</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your freelance contract and our AI instantly highlights red flags — unlimited revisions, unclear scope, bad payment terms, and IP traps — before you sign.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {flags.map((f) => (
            <span key={f.label} className="flex items-center gap-1.5 bg-[#161b22] border border-[#30363d] text-sm px-3 py-1.5 rounded-full">
              <span>{f.icon}</span>
              <span className="text-[#c9d1d9]">{f.label}</span>
            </span>
          ))}
        </div>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start Scanning — $13/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. No contracts required.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$13</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited contract scans",
              "Severity ratings per clause",
              "Plain-English explanations",
              "PDF & text upload support",
              "Instant AI analysis",
              "Private & secure processing"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{faq.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} Contract Red Flag Scanner. All rights reserved.
      </footer>
    </main>
  );
}
