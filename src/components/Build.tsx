import { CodeXml } from "lucide-react";
import { Reveal } from "./Reveal";

const STACK = ["React.js", "Next.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "WordPress", "AWS"];

const PROJECTS = [
  { name: "CRM for EdTech", tag: "Leads, enrollments & fees", stack: "Next.js · Node · MongoDB · AWS" },
  { name: "Learning Management System", tag: "Student, teacher & admin portals", stack: "React · Node · PostgreSQL" },
  { name: "Job Portal", tag: "Hiring pipeline & resumes", stack: "Next.js · Node · MongoDB · S3" },
  { name: "Blog Publishing Platform", tag: "SEO-friendly content engine", stack: "Next.js · Node · MongoDB" },
  { name: "Movie Booking App", tag: "Seats, shows & tickets", stack: "React · Node · MongoDB" },
];

export function Build() {
  return (
    <section id="build" className="px-5 py-20 md:py-24">
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-5">Also a MERN stack trainer</p>
          <h2 className="section-title text-[40px] sm:text-5xl md:text-[60px]">
            I also build the sites <span className="text-muted">your ads land on.</span>
          </h2>
          <p className="mt-6 max-w-[500px] text-lg text-ink-soft">
            Good ads die on slow, confusing pages. I teach and build full-stack web apps too, so my students
            understand both sides: the click and the page that converts it.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <span key={t} className="rounded-full border border-line bg-card px-3 py-1 text-sm font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line px-6 py-4">
            <CodeXml className="size-4 text-muted" />
            <span className="eyebrow">Selected builds</span>
          </div>
          <ul>
            {PROJECTS.map((p, i) => (
              <li key={p.name} className="border-b border-line last:border-0">
                <Reveal delay={i * 0.04} className="group flex flex-col gap-1 px-6 py-5 transition-colors hover:bg-paper sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-display text-lg font-bold tracking-tight">{p.name}</div>
                    <div className="text-sm text-ink-soft">{p.tag}</div>
                  </div>
                  <div className="font-mono text-xs text-muted">{p.stack}</div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
