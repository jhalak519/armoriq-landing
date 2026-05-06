import SparkIcon from "@/components/svgs/SparkIcon";

const featureBadges = [
  "Enterprise-grade security",
  "Cryptographic enforcement",
  "Real-time protection",
  "Seamless integration",
];

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white py-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {featureBadges.map((badge) => (
          <div key={badge} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-700">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <SparkIcon />
            </span>
            <span className="font-medium">{badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
