import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Journey"
          subtitle="2 years of building production React, Next.js, and TypeScript applications with a focus on scalable UI architecture and API reliability."
        />

        <div className="space-y-6">
          {portfolioData.experience.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8 dark:border-white/10 dark:bg-zinc-900/50"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-zinc-200/80 pb-5 sm:flex-row sm:items-center dark:border-white/10">
                <div>
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      {exp.company}
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white">
                    {exp.role}
                  </h3>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
