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
