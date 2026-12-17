"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { TechBadge } from "./TechBadge";

const coreBadges = [
  "React & Next.js",
  "TypeScript",
  "Node.js & Express",
  "Golang",
  "PostgreSQL",
  "MongoDB",
  "TanStack Query",
  "Redux & Zustand",
  "Tailwind & MUI",
];

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="about"
      className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden border-b border-zinc-200/80 py-10 sm:py-14 dark:border-white/10"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15"
      />

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 backdrop-blur-sm dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>Software Engineer</span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
            {portfolioData.name}
          </h1>

          <p className="animate-fade-up-delay-1 mt-4 text-lg font-medium leading-relaxed text-zinc-800 sm:text-xl dark:text-zinc-200">
            {portfolioData.headline}
          </p>

          <p className="animate-fade-up-delay-2 mt-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {portfolioData.summary}
          </p>

          <div className="animate-fade-up-delay-2 mt-7 flex flex-wrap gap-2">
            {coreBadges.map((badge) => (
              <TechBadge key={badge} name={badge} />
            ))}
          </div>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              View Experience
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/85 px-4 py-3 text-sm font-medium text-zinc-800 backdrop-blur-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-zinc-900/75 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  Copied email!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  {portfolioData.contact.email}
                </>
              )}
            </button>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white/85 text-zinc-700 backdrop-blur-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-zinc-900/75 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white/85 text-zinc-700 backdrop-blur-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-zinc-900/75 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                aria-label="Send email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white/85 text-zinc-700 backdrop-blur-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-zinc-900/75 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
