import { PageHeader } from "@/components/PageHeader";
import { achievements } from "@/data/portfolioContent";

export function AchievementsPage() {
  return (
    <section className="border-b border-[var(--border)] px-8 py-[88px] max-md:px-5 max-md:py-14">
      <PageHeader
        title="Dolor Sit"
        description="Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum."
      />
      <div className="mt-10 grid border-t border-[var(--border)]">
        {achievements.map((achievement) => (
          <article
            className="grid gap-6 border-b border-[var(--border)] py-8 md:grid-cols-[0.85fr_1.15fr]"
            key={achievement.title}
          >
            <h2 className="m-0 text-[clamp(28px,4vw,52px)] leading-none font-medium tracking-[-0.055em] text-[var(--text-h)] text-balance">
              {achievement.title}
            </h2>
            <p className="m-0 max-w-[44rem] text-lg leading-relaxed">
              {achievement.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
