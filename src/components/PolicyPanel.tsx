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
