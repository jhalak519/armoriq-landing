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
