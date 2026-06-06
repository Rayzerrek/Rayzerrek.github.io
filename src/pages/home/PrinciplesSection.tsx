import { principles } from "@/data/portfolioContent";

export function PrinciplesSection() {
  return (
    <section
      className="grid border-b border-[var(--border)] max-md:grid-cols-1 max-md:px-5 md:grid-cols-4"
      aria-label="Zasady pracy"
    >
      {principles.map((principle, index) => (
        <div
          className="min-h-[220px] border-r border-[var(--border)] p-7 last:border-r-0 max-md:min-h-0 max-md:border-r-0 max-md:border-b max-md:px-0 max-md:last:border-b-0"
          key={principle}
        >
          <span className="font-mono text-xs text-[var(--accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-[92px] text-[22px] leading-[1.15] tracking-[-0.03em] text-[var(--text-h)] max-md:mt-6 text-pretty">
            {principle}
          </p>
        </div>
      ))}
    </section>
  );
}
