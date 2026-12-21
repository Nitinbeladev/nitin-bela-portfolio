import { Briefcase, Building2, GraduationCap, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";

const WHO = [
  {
    icon: GraduationCap,
    who: "Students & freshers",
    line: "Get job-ready with skills agencies actually hire for.",
    color: "bg-blue text-white",
  },
  {
    icon: Briefcase,
    who: "Career switchers",
    line: "Move into marketing with a portfolio, not just a certificate.",
    color: "bg-pink text-white",
  },
  {
    icon: Rocket,
    who: "Founders & local businesses",
    line: "Stop boosting posts. Run your own ads and get leads.",
    color: "bg-lime text-ink",
  },
  {
    icon: Building2,
    who: "Teams & institutes",
    line: "Corporate workshops and batch training on Meta, Google & SEO.",
    color: "bg-orange text-white",
  },
];

export function Audience() {
  return (
    <section className="px-5 pb-24 md:pb-32">
      <div className="mx-auto max-w-[1180px] rounded-[36px] border-2 border-ink bg-card p-7 shadow-[var(--shadow-chunky-lg)] md:p-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="section-title max-w-[560px] text-4xl md:text-[56px]">
            Who learns <span className="text-muted">with me.</span>
          </h2>
          <a href="#contact" className="pill pill-press h-12 self-start bg-blue px-6 text-white md:self-auto">
            Find your fit →
          </a>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WHO.map((w, i) => (
            <Reveal key={w.who} delay={i * 0.05} className="rounded-3xl bg-paper p-6">
              <div className={`grid size-11 place-items-center rounded-2xl ${w.color}`}>
                <w.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{w.who}</h3>
              <p className="mt-1.5 text-[15px] text-ink-soft">{w.line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
