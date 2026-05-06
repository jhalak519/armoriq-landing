# Suggested file split for the ArmoriQ light landing page

## `app/page.tsx`
```tsx
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ProblemSection from "@/components/ProblemSection";
import PlatformSection from "@/components/PlatformSection";
import DifferentiationSection from "@/components/DifferentiationSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#fcfcfb] text-slate-900 antialiased">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Header />
        <main>
          <HeroSection />
          <TrustBar />
          <ProblemSection />
          <PlatformSection />
          <DifferentiationSection />
          <FaqSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
```

## `components/Header.tsx`
```tsx
import LogoMark from "@/components/svgs/LogoMark";

const navItems = ["Platform", "Why ArmoriQ", "Resources", "FAQ", "Pricing"];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="flex h-20 items-center justify-between gap-4">
        <LogoMark />
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-900 sm:inline-block">
            Log in
          </a>
          <a
            href="#cta"
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(249,115,22,0.28)] transition hover:bg-orange-600"
          >
            Book a demo
          </a>
        </div>
      </div>
    </header>
  );
}
```

## `components/HeroSection.tsx`
```tsx
import HeroIllustration from "@/components/svgs/HeroIllustration";

const trustLogos = ["atlan", "CREDAL", "miro", "decagon", "ramp"];

export default function HeroSection() {
  return (
    <section className="grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
      <div>
        <div className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
          AI Agent Security Platform
        </div>
        <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Stop AI agents <span className="text-orange-500">from going rogue.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
          ArmoriQ enforces intent, cryptographically blocks unauthorized actions, and gives you full control over every AI agent.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#cta" className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(249,115,22,0.28)] transition hover:bg-orange-600">
            Book a demo
          </a>
          <a href="#platform" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50">
            See how it works
          </a>
        </div>

        <div className="mt-10">
          <div className="text-sm font-medium text-slate-500">Trusted by security-first teams</div>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4 text-xl font-semibold tracking-wide text-slate-400">
            {trustLogos.map((logo) => (
              <div key={logo} className="opacity-80">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      <HeroIllustration />
    </section>
  );
}
```

## `components/TrustBar.tsx`
```tsx
import SparkIcon from "@/components/svgs/SparkIcon";

const featureBadges = [
  "Enterprise-grade security",
  "Cryptographic enforcement",
  "Real-time protection",
  "Seamless integration",
];

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white py-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {featureBadges.map((badge) => (
          <div key={badge} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-700">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <SparkIcon />
            </span>
            <span className="font-medium">{badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## `components/ProblemSection.tsx`
```tsx
import LockIcon from "@/components/svgs/LockIcon";
import ToolsIcon from "@/components/svgs/ToolsIcon";

const problemCards = [
  { title: "Unrestricted tool access", desc: "Agents can call tools they should not, escalating risk." },
  { title: "Data leaks", desc: "Sensitive data can be exfiltrated in seconds." },
  { title: "Compliance gaps", desc: "Hard to prove what agents did and why." },
  { title: "Reputation at risk", desc: "One rogue action can erode trust instantly." },
];

export default function ProblemSection() {
  return (
    <section className="py-20">
      <div className="text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.26em] text-orange-500">The problem</div>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          AI agents are powerful.
          <br />
          But they can act <span className="text-orange-500">outside your intent.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
          Without guardrails, agents can leak data, misuse tools, and trigger actions you never approved.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {problemCards.map((card, idx) => (
          <div key={card.title} className="group rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 text-orange-500">
              {idx % 2 === 0 ? <ToolsIcon /> : <LockIcon />}
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## `components/PlatformSection.tsx`
```tsx
import ShieldIcon from "@/components/svgs/ShieldIcon";
import PolicyPanel from "@/components/PolicyPanel";

const platformFeatures = [
  { title: "Define & enforce intent", desc: "Specify what agents can and cannot do at a granular level." },
  { title: "Cryptographic guardrails", desc: "Decisions are enforced, verifiable, and tamper-proof." },
  { title: "Real-time protection", desc: "Block unauthorized actions before they execute." },
  { title: "Full visibility & audit trail", desc: "Know exactly what happened, why, and when." },
];

export default function PlatformSection() {
  return (
    <section id="platform" className="py-20">
      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.26em] text-orange-500">The platform</div>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Security that understands <span className="text-orange-500">how AI agents work.</span>
          </h2>

          <div className="mt-8 space-y-5">
            {platformFeatures.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 text-orange-500">
                  <ShieldIcon />
                </div>
                <div>
                  <div className="text-base font-semibold text-slate-900">{item.title}</div>
                  <div className="mt-1 text-sm leading-7 text-slate-600">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#cta" className="rounded-full bg-orange-500 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-orange-600">
              Explore the platform
            </a>
            <a href="#faq" className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-50">
              View docs
            </a>
          </div>
        </div>

        <PolicyPanel />
      </div>
    </section>
  );
}
```

## `components/PolicyPanel.tsx`
```tsx
export default function PolicyPanel() {
  const activity = [
    ["Transfer $2,500", "Allowed", "2s ago", "emerald"],
    ["Transfer $25,000", "Blocked", "5s ago", "rose"],
    ["Delete Database", "Blocked", "12s ago", "rose"],
    ["Send Report", "Allowed", "18s ago", "emerald"],
  ] as const;

  return (
    <div className="rounded-[1.75rem] border border-orange-100 bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="text-sm font-semibold text-slate-900">Policy: Financial Operations</div>
          <div className="mt-1 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">Active</div>
        </div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Intent</div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-700">
            Allow fund transfers up to $10,000 to verified recipients only.
          </p>
          <div className="mt-5 space-y-3 text-sm">
            {[
              ["Recipient verification", "Enforced"],
              ["Amount limit", "Enforced"],
              ["Time window", "Enforced"],
              ["Approval required", "Conditional"],
            ].map(([label, status]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-slate-700">{label}</span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status === "Enforced" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-700"}`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Recent activity</div>
          <div className="mt-4 space-y-3">
            {activity.map(([name, state, time, tone]) => (
              <div key={name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <div>
                  <div className="font-medium text-slate-900">{name}</div>
                  <div className="mt-1 text-xs text-slate-500">{time}</div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone === "emerald" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
                  {state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

## `components/DifferentiationSection.tsx`
```tsx
import SparkIcon from "@/components/svgs/SparkIcon";
import ShieldIcon from "@/components/svgs/ShieldIcon";
import ToolsIcon from "@/components/svgs/ToolsIcon";

const differentiators = [
  { title: "Purpose-built for AI agents", desc: "Designed from the ground up for agentic systems." },
  { title: "Cryptographic enforcement", desc: "Not just recommendations — verifiable guarantees." },
  { title: "Developer-friendly", desc: "Easy to integrate, powerful out of the box." },
  { title: "Enterprise ready", desc: "Scalable, compliant, and battle-tested." },
];

export default function DifferentiationSection() {
  return (
    <section className="py-16">
      <div className="text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.26em] text-orange-500">Built different</div>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Why security-first teams choose <span className="text-orange-500">ArmoriQ</span>
        </h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-4">
        {differentiators.map((item, idx) => (
          <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                {idx === 1 ? <ShieldIcon /> : idx === 2 ? <ToolsIcon /> : <SparkIcon />}
              </div>
              <div className="text-2xl font-bold text-orange-200">0{idx + 1}</div>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## `components/FaqSection.tsx`
```tsx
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
```

## `components/CtaSection.tsx`
```tsx
export default function CtaSection() {
  return (
    <section id="cta" className="py-6 pb-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-white px-6 py-14 text-center shadow-sm sm:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.12),transparent_36%)]" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">Ready to secure your AI agents?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">Book a demo and see ArmoriQ in action.</p>
          <a href="#" className="mt-8 inline-flex rounded-full bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600">
            Book a demo
          </a>
        </div>
      </div>
    </section>
  );
}
```

## `components/Footer.tsx`
```tsx
import LogoMark from "@/components/svgs/LogoMark";

export default function Footer() {
  const cols = [
    ["Platform", ["Overview", "How it works", "Integrations", "Pricing"]],
    ["Resources", ["Docs", "Blog", "Security", "Status"]],
    ["Company", ["About us", "Careers", "Contact"]],
    ["Legal", ["Privacy policy", "Terms of service"]],
  ] as const;

  return (
    <footer className="border-t border-slate-200 py-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <LogoMark />
          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-600">Security that understands how AI agents work.</p>
          <div className="mt-5 flex gap-3 text-slate-500">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium">GitHub</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium">LinkedIn</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium">X</span>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {cols.map(([title, links]) => (
            <div key={title}>
              <div className="text-sm font-semibold text-slate-900">{title}</div>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                {links.map((link) => (
                  <div key={link}>{link}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">© 2025 ArmoriQ.ai, Inc. All rights reserved.</div>
    </footer>
  );
}
```

## `components/svgs/LogoMark.tsx`
```tsx
export default function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white shadow-sm">
        <svg viewBox="0 0 48 48" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" stroke="#f97316" strokeWidth="2.5" />
          <path d="M13 24l5-5 5 10 6-12 6 7" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="text-sm font-bold tracking-[0.24em] text-slate-900">ARMORIQ</div>
    </div>
  );
}
```

## `components/svgs/HeroIllustration.tsx`
```tsx
export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.18),transparent_55%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-white/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(251,146,60,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(251,146,60,0.06)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="relative flex min-h-[520px] items-center justify-center">
          <svg viewBox="0 0 700 520" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="shieldStroke" x1="0" x2="1">
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="350" cy="350" rx="140" ry="26" fill="rgba(249,115,22,0.09)" />
            <ellipse cx="350" cy="350" rx="240" ry="42" fill="none" stroke="rgba(249,115,22,0.2)" strokeDasharray="8 10" />
            <circle cx="350" cy="235" r="126" fill="url(#glow)" />
            <path d="M350 122c58 17 102 36 102 36v76c0 82-52 132-102 154-50-22-102-72-102-154v-76s44-19 102-36z" fill="rgba(255,255,255,0.82)" stroke="url(#shieldStroke)" strokeWidth="6" />
            <path d="M350 168c37 11 64 23 64 23v47c0 46-30 75-64 91-34-16-64-45-64-91v-47s27-12 64-23z" fill="none" stroke="rgba(249,115,22,0.35)" strokeWidth="4" />
            <circle cx="350" cy="230" r="43" fill="#fff" stroke="rgba(249,115,22,0.8)" strokeWidth="4" />
            <path d="M329 230l8-8 8 15 10-19 10 12" fill="none" stroke="#111827" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className="absolute left-4 top-10 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="text-xs text-slate-500">AI Agent</div>
            <div className="mt-1 font-medium text-slate-900">SalesCopilot</div>
          </div>
          <div className="absolute right-5 top-12 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="text-xs text-slate-500">Tool Call</div>
            <div className="mt-1 font-medium text-slate-900">Delete DB</div>
            <div className="mt-1 text-xs font-semibold text-rose-500">Blocked</div>
          </div>
          <div className="absolute left-8 bottom-24 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="text-xs text-slate-500">Tool Call</div>
            <div className="mt-1 font-medium text-slate-900">Send Email</div>
            <div className="mt-1 text-xs font-semibold text-emerald-500">Allowed</div>
          </div>
          <div className="absolute right-6 bottom-24 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="text-xs text-slate-500">Tool Call</div>
            <div className="mt-1 font-medium text-slate-900">Transfer Funds</div>
            <div className="mt-1 text-xs font-semibold text-rose-500">Blocked</div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## `components/svgs/SparkIcon.tsx`
```tsx
export default function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z" stroke="#f97316" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
```

## `components/svgs/ShieldIcon.tsx`
```tsx
export default function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6l7-3z" stroke="#f97316" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-5" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
```

## `components/svgs/LockIcon.tsx`
```tsx
export default function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" stroke="#f97316" strokeWidth="1.8" />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
```

## `components/svgs/ToolsIcon.tsx`
```tsx
export default function ToolsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M14 5a4 4 0 0 0-5.5 5.5L4 15l5 5 4.5-4.5A4 4 0 1 0 14 5z" stroke="#f97316" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16.5 7.5L20 4" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
```

## Notes
- Put all SVG files under `components/svgs/`.
- Keep `"use client"` only in `FaqSection.tsx` because it uses state.
- If you want, I can also convert this into a real ready-to-paste Next.js folder tree with every file separated cleanly for copy/paste.
