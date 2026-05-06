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
