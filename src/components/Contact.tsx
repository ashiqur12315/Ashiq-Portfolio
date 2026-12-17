"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Interested in collaborating on React, Next.js, or TypeScript projects, or have a frontend engineering role in mind? Feel free to reach out."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-900/50">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Email
                </p>
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="block truncate text-sm font-semibold text-zinc-900 hover:underline dark:text-white"
                >
                  {portfolioData.contact.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <a
            href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                Phone
              </p>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                {portfolioData.contact.phone}
              </p>
            </div>
          </a>

          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <LinkedInIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                LinkedIn
              </p>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                Connect on LinkedIn
              </p>
            </div>
          </a>

          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-white/10 dark:bg-zinc-900/50 dark:hover:border-emerald-500/40"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <GitHubIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                GitHub
              </p>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                Explore GitHub Profile
              </p>
            </div>
          </a>
        </div>
      </div>

      <footer className="mx-auto mt-20 max-w-5xl border-t border-zinc-200/80 px-4 pt-8 text-center text-xs text-zinc-500 sm:flex sm:items-center sm:justify-between sm:px-6 sm:text-left dark:border-white/10 dark:text-zinc-500">
        <p>
          © 2026 {portfolioData.name}. Built with Next.js
          & Tailwind CSS.
        </p>
        <p className="mt-2 font-mono sm:mt-0">{portfolioData.role}</p>
      </footer>
    </section>
  );
}
