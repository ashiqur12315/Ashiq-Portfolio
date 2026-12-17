import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { education, courses } = portfolioData;

  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education & Courses"
          title="Academic Background & Certifications"
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Degree card */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 lg:col-span-2 dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="h-5 w-5" />
            </div>

            <p className="mt-4 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {education.period}
            </p>
            <h3 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {education.field}
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {education.institution}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
              <span>CGPA:</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {education.cgpa}
              </span>
            </div>
          </div>

          {/* Professional courses */}
          <div className="space-y-4 lg:col-span-3">
            {courses.map((course) => (
              <div
                key={course.title}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 sm:flex-row sm:items-center dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {course.issuer}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      <span>{course.period}</span>
                      {course.score && (
                        <>
                          <span>•</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Score: {course.score}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {course.certificateUrl ? (
                  <a
                    href={course.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
                  >
                    E-certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    E-certificate
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
