export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface CourseItem {
  title: string;
  issuer: string;
  period: string;
  score?: string;
  certificateUrl?: string;
}

export interface ProjectHighlight {
  title: string;
  domain: string;
  summary: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const portfolioData = {
  name: "Md. Ashiqur Rahman",
  shortName: "Ashiqur Rahman",
  role: "Software Engineer",
  headline:
    "Building scalable, type-safe full-stack web applications with React, Next.js, TypeScript, Node.js, Golang & MongoDB.",
  summary:
    "Software Engineer with 2.5+ years of experience building production web applications using React, Next.js, TypeScript, and modern frontend technologies, alongside backend development with Node.js, Express.js, Golang, PostgreSQL, MongoDB, SQL, and JWT authentication. Experienced in designing scalable UI architectures, integrating REST APIs and payment gateways (Stripe, SSLCommerz), and collaborating within Agile teams. Strong believer in learning technologies based on project requirements and leveraging AI-assisted development responsibly through debugging, documentation, and code reviews.",
  contact: {
    email: "ashiqur12315@gmail.com",
    phone: "+880 1837289986",
    // TODO: Replace with your actual LinkedIn and GitHub profile URLs
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
  },
  experience: [
    {
      role: "Software Engineer",
      company: "Hubar Tech Ltd.",
      period: "July 2024 – Present",
      highlights: [
        "Built scalable React and Next.js applications using TypeScript, React Hook Form, TanStack Query, Redux, Zustand, Tailwind CSS, and Material UI.",
        "Designed reusable component architecture to improve consistency, maintainability, and development efficiency across multiple application modules.",
        "Integrated REST APIs with optimized caching, loading states, and robust error handling.",
        "Collaborated with backend engineers to define API contracts and resolve production issues.",
        "Implemented role-based access control (RBAC), complex form validation, routing, and state management for enterprise POS and healthcare software.",
        "Participated in code reviews and debugging sessions to improve software quality.",
        "Used AI-assisted development tools to accelerate implementation while validating generated code for correctness, maintainability, and security.",
        "Quickly learned and adopted modern libraries and development tools based on project requirements, contributing effectively across multiple application modules.",
      ],
      stack: [
        "React",
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "Redux",
        "Zustand",
        "React Hook Form",
        "Tailwind CSS",
        "Material UI",
      ],
    },
  ] satisfies ExperienceItem[],
  /**
   * Domain & production work highlights derived from professional experience.
   * Add liveUrl / repoUrl or additional personal projects here anytime.
   */
  workHighlights: [
    {
      title: "Enterprise POS Platform",
      domain: "Production Web Application · Hubar Tech Ltd.",
      summary:
        "Scalable point-of-sale frontend engineered with role-based access control, complex multi-step form validation, and predictable global state management.",
      highlights: [
        "Role-based access control (RBAC) and protected routing across modules",
        "Complex form workflows built with React Hook Form",
        "Optimized REST API caching and error handling via TanStack Query",
      ],
      tags: ["Next.js", "TypeScript", "Redux", "Zustand", "TanStack Query"],
    },
    {
      title: "Healthcare Software Suite",
      domain: "Production Web Application · Hubar Tech Ltd.",
      summary:
        "Modular healthcare interface focused on reliability, clear loading/error states, and reusable UI primitives shared across clinical and administrative workflows.",
      highlights: [
        "Reusable component architecture with Tailwind CSS & Material UI",
        "API contract alignment with backend engineers for high-reliability data flows",
        "Rigorous code reviews and debugging for production stability",
      ],
      tags: ["React", "TypeScript", "Material UI", "Tailwind CSS", "REST APIs"],
    },
    {
      title: "Full-Stack & Payment Integrations",
      domain: "Core Engineering Capabilities",
      summary:
        "End-to-end familiarity with Node.js, Express.js, Golang, JWT authentication, PostgreSQL, MongoDB, SQL, and payment gateways including Stripe and SSLCommerz.",
      highlights: [
        "JWT-based authentication & RESTful backend integration",
        "Payment gateway experience with Stripe and SSLCommerz",
        "Cross-platform foundation with React Native",
      ],
      tags: [
        "Node.js",
        "Express.js",
        "Golang",
        "PostgreSQL",
        "MongoDB",
        "SQL",
        "JWT",
        "Stripe",
        "SSLCommerz",
      ],
    },
  ] as ProjectHighlight[],
  skills: [
    {
      category: "Front-End",
      description: "Production UI frameworks, state management, and styling systems",
      items: [
        "React",
        "Next.js",
        "React Native",
        "Redux",
        "Zustand",
        "TanStack Query",
        "Axios",
        "Tailwind CSS",
        "Material UI",
      ],
    },
    {
      category: "Languages",
      description: "Strongly typed frontend & versatile general-purpose languages",
      items: ["TypeScript", "JavaScript (ES6+)", "Golang", "Python"],
    },
    {
      category: "Back-End & Payments",
      description: "Server-side APIs, databases, auth, and payment gateways",
      items: [
        "Node.js",
        "Express.js",
        "Golang",
        "PostgreSQL",
        "MongoDB",
        "SQL",
        "JSON Web Token",
        "SSLCommerz",
        "Stripe",
      ],
    },
    {
      category: "Tools & AI Workflow",
      description: "Version control, API testing, and AI-assisted development",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "Antigravity",
        "Cursor",
        "GitHub Copilot",
        "ChatGPT",
      ],
    },
  ] satisfies SkillGroup[],
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Communication Engineering",
    institution: "Vel Tech University, Chennai, India",
    period: "Aug 2020 – May 2024",
    cgpa: "7.97 / 10.00",
  },
  courses: [
    {
      title: "The Joy Of Computing using Python",
      issuer: "Indian Institute of Technology (IIT), Chennai, India",
      period: "Jan 2023 – Apr 2023",
      score: "79%",
      certificateUrl:
        "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23CS20S7334176204327171",
    },
    {
      title: "Complete Web Development with Jhankar Mahbub",
      issuer: "Programming Hero",
      period: "Jan 2024 – Jun 2024",
      certificateUrl:
        "https://drive.google.com/file/d/1vx4kSAD6bkHyn6YsQ_JJbgQcbPxfovw5/view",
    },
  ] satisfies CourseItem[],
};
