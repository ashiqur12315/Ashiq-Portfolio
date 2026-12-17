import type { ComponentType } from "react";
import {
  SiAxios,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGo,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedux,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  Bot,
  CreditCard,
  Database,
  Globe,
  Layers,
  MessageSquare,
  Sparkles,
  Terminal,
} from "lucide-react";

type IconComponent = ComponentType<{ className?: string }>;

interface TechEntry {
  icon: IconComponent;
  colorClass: string;
}

const techMap: Record<string, TechEntry> = {
  React: { icon: SiReact, colorClass: "text-sky-500 dark:text-sky-400" },
  "React & Next.js": {
    icon: SiReact,
    colorClass: "text-sky-500 dark:text-sky-400",
  },
  "React Native": {
    icon: SiReact,
    colorClass: "text-cyan-500 dark:text-cyan-400",
  },
  "Next.js": {
    icon: SiNextdotjs,
    colorClass: "text-zinc-900 dark:text-white",
  },
  TypeScript: {
    icon: SiTypescript,
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  "JavaScript (ES6+)": {
    icon: SiJavascript,
    colorClass: "text-amber-500 dark:text-yellow-400",
  },
  Golang: { icon: SiGo, colorClass: "text-cyan-600 dark:text-cyan-400" },
  Python: { icon: SiPython, colorClass: "text-blue-500 dark:text-amber-300" },
  Redux: {
    icon: SiRedux,
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  "Redux & Zustand": {
    icon: SiRedux,
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  Zustand: {
    icon: Layers,
    colorClass: "text-amber-600 dark:text-amber-400",
  },
  "TanStack Query": {
    icon: SiReactquery,
    colorClass: "text-rose-500 dark:text-rose-400",
  },
  "React Hook Form": {
    icon: SiReacthookform,
    colorClass: "text-pink-600 dark:text-pink-400",
  },
  Axios: {
    icon: SiAxios,
    colorClass: "text-indigo-600 dark:text-indigo-400",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    colorClass: "text-teal-500 dark:text-teal-400",
  },
  "Tailwind & MUI": {
    icon: SiTailwindcss,
    colorClass: "text-teal-500 dark:text-teal-400",
  },
  "Material UI": {
    icon: SiMui,
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  "Node.js": {
    icon: SiNodedotjs,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  "Node.js & Express": {
    icon: SiNodedotjs,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  "Express.js": {
    icon: SiExpress,
    colorClass: "text-zinc-800 dark:text-zinc-200",
  },
  "JSON Web Token": {
    icon: SiJsonwebtokens,
    colorClass: "text-fuchsia-600 dark:text-fuchsia-400",
  },
  JWT: {
    icon: SiJsonwebtokens,
    colorClass: "text-fuchsia-600 dark:text-fuchsia-400",
  },
  MongoDB: {
    icon: SiMongodb,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    colorClass: "text-sky-600 dark:text-sky-400",
  },
  SQL: {
    icon: Database,
    colorClass: "text-cyan-600 dark:text-cyan-400",
  },
  Stripe: {
    icon: SiStripe,
    colorClass: "text-indigo-600 dark:text-indigo-400",
  },
  SSLCommerz: {
    icon: CreditCard,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  "REST APIs": {
    icon: Globe,
    colorClass: "text-sky-600 dark:text-sky-400",
  },
  Git: { icon: SiGit, colorClass: "text-orange-600 dark:text-orange-400" },
  GitHub: { icon: SiGithub, colorClass: "text-zinc-900 dark:text-white" },
  Postman: {
    icon: SiPostman,
    colorClass: "text-orange-500 dark:text-orange-400",
  },
  Antigravity: {
    icon: Sparkles,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  Cursor: {
    icon: Bot,
    colorClass: "text-zinc-800 dark:text-zinc-200",
  },
  "GitHub Copilot": {
    icon: SiGithubcopilot,
    colorClass: "text-zinc-900 dark:text-zinc-100",
  },
  ChatGPT: {
    icon: MessageSquare,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
};

interface TechBadgeProps {
  name: string;
  className?: string;
}

export function TechBadge({ name, className = "" }: TechBadgeProps) {
  const entry = techMap[name];
  const Icon = entry?.icon ?? Terminal;
  const colorClass =
    entry?.colorClass ?? "text-emerald-600 dark:text-emerald-400";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-[13px] font-medium text-zinc-800 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 ${className}`}
    >
      <Icon className={`h-4 w-4 shrink-0 ${colorClass}`} />
      <span>{name}</span>
    </span>
  );
}
