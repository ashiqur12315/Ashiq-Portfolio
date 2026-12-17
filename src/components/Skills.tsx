import { Code2, Cpu, Database, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { TechBadge } from "./TechBadge";

const categoryIcons: Record<string, typeof Code2> = {
  "Front-End": Code2,
  Languages: Cpu,
  "Back-End & Payments": Database,
  "Tools & AI Workflow": Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          subtitle="A practical, production-tested stack spanning modern frontend architecture, backend APIs, payments, and AI-assisted engineering workflows."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {portfolioData.skills.map((group) => {
            const Icon = categoryIcons[group.category] ?? Code2;
            return (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                      {group.category}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <TechBadge key={skill} name={skill} className="px-3.5 py-2 text-sm" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
