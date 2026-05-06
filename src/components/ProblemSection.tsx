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
