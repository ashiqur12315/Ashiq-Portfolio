import { ArrowUpRight, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function FeaturedWork() {
  return (
    <section
      id="work"
      className="border-b border-zinc-200/80 py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Production Domains"
          title="What I Build"
          subtitle="Core enterprise software domains and engineering capabilities from my production work. Add live demos or GitHub repositories anytime in src/data/portfolio.ts."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.workHighlights.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-emerald-500/40 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Layers className="h-4 w-4" />
                  </span>
                  {(project.liveUrl || project.repoUrl) && (
                    <a
                      href={project.liveUrl || project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {project.domain}
                </p>
                <h3 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {tag}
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
