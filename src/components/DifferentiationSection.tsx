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
