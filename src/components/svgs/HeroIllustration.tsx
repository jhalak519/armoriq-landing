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
