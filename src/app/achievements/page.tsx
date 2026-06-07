import { CertificateIcon } from "@phosphor-icons/react/dist/ssr/Certificate";
import { MedalIcon } from "@phosphor-icons/react/dist/ssr/Medal";
import { TrophyIcon } from "@phosphor-icons/react/dist/ssr/Trophy";

const achievements = [
  {
    title: "Lorem achievement one",
    period: "2026",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
  {
    title: "Lorem achievement two",
    period: "2026",
    body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
  {
    title: "Lorem achievement three",
    period: "2026",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
];

const icons = [TrophyIcon, MedalIcon, CertificateIcon];

export default function AchievementsPage() {
  return (
    <div className="py-20 sm:py-28">
      <section className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:items-end">
        <div>
          <p className="mb-7 font-mono text-xs tracking-[0.28em] text-[var(--cloudflare)] uppercase">
            Achievements
          </p>
          <h1 className="max-w-4xl font-serif text-6xl leading-[0.92] tracking-[-0.055em] text-balance sm:text-8xl">
            Lorem ipsum wins.
          </h1>
        </div>
        <p className="text-sm leading-7 text-[var(--muted)]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore.
        </p>
      </section>

      <section className="mt-20 grid gap-4 lg:grid-cols-3">
        {achievements.map((achievement, index) => {
          const Icon = icons[index] ?? CertificateIcon;

          return (
            <article key={achievement.title} className="border border-white/10 bg-white/[0.03] p-7">
              <div className="mb-16 flex items-center justify-between">
                <Icon size={24} weight="duotone" className="text-[var(--cloudflare)]" />
                <span className="font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
                  {achievement.period}
                </span>
              </div>
              <h2 className="text-2xl tracking-[-0.03em] text-[var(--foreground)]">
                {achievement.title}
              </h2>
              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">{achievement.body}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
