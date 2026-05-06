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
