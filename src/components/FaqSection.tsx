"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is ArmoriQ?",
    a: "ArmoriQ is an AI agent security platform that enforces intent, blocks unauthorized actions, and gives teams full control over agent behavior.",
  },
  {
    q: "How is ArmoriQ different?",
    a: "It focuses on cryptographic enforcement and real-time blocking rather than after-the-fact monitoring alone.",
  },
  {
    q: "How does cryptographic enforcement work?",
    a: "Policies and approvals are turned into verifiable controls that can be checked before a tool call is allowed to execute.",
  },
  {
    q: "What frameworks and platforms are supported?",
    a: "The product is designed to fit modern AI agent stacks and can be integrated into existing workflows without backend changes.",
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20">
      <div className="text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.26em] text-orange-500">FAQ</div>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">Frequently asked questions</h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <button
                key={faq.q}
                onClick={() => setOpenFaq(open ? null : idx)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-base font-medium text-slate-900">{faq.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-lg font-light text-slate-500">
                    {open ? "−" : "+"}
                  </span>
                </div>
                {open && <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{faq.a}</p>}
              </button>
            );
          })}
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-gradient-to-br from-white to-orange-50 p-8 shadow-sm">
          <div className="text-2xl font-semibold tracking-[-0.02em] text-slate-900">Still have questions?</div>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
            Our security experts are here to help you map controls to your agent workflows.
          </p>
          <a href="#cta" className="mt-6 inline-flex rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
            Contact sales
          </a>
        </div>
      </div>
    </section>
  );
}
