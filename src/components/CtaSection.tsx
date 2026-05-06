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
