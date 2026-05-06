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
