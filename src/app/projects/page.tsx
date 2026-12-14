"use client";
import { useState } from "react";
import { Container, Heading, Paragraph } from "@/components";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiLayers, FiCpu, FiBriefcase } from "react-icons/fi";

type Category = "All" | "Enterprise" | "Personal" | "Studies";

interface Project {
  title: string;
  description: string;
  tech: string[];
  status: "Production" | "Completed" | "In Development";
  highlights: string[];
  group: Exclude<Category, "All">;
  tag: string;
  company?: string;
  metric?: string;
  featured?: boolean;
  github?: string;
}

const projects: Project[] = [
  {
    title: "Gamified Lead Capture Platform",
    company: "Embraer",
    description:
      "Interactive lead-capture web application built for corporate aviation events on Salesforce Experience Cloud, turning booth engagement into real-time CRM pipeline.",
    tech: [
      "Salesforce Experience Cloud",
      "Lightning Web Components",
      "Apex",
      "SLDS",
      "JavaScript",
    ],
    status: "Production",
    metric: "200+ leads captured at launch event",
    highlights: [
      "Gamified event attendee flow integrated directly with Salesforce CRM",
      "Custom Lightning Web Components with real-time analytics",
      "Apex backend services handling validation and lead routing",
    ],
    group: "Enterprise",
    tag: "Enterprise · Embraer",
    featured: true,
  },
  {
    title: "Enterprise Process & Quote Automation",
    company: "Embraer",
    description:
      "Full-stack internal automation suite streamlining sales quoting, standardized PDF generation, automated email distribution, and cross-system REST integrations.",
    tech: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "Salesforce",
      "Apex",
      "LWC",
    ],
    status: "Production",
    metric: "Automated end-to-end quote generation",
    highlights: [
      "Automated sales quote builder with PDF rendering and mailing lists",
      "RESTful API integrations connecting internal services and Salesforce",
      "Custom dashboards, objects, and operational reporting",
    ],
    group: "Enterprise",
    tag: "Enterprise · Embraer",
    featured: true,
  },
  {
    title: "SmartNote-AI",
    description:
      "AI-powered note-taking and knowledge workspace built with Next.js, TypeScript, and Supabase, featuring LLM-generated summaries, semantic organization, and fast search.",
    tech: ["Next.js", "TypeScript", "React", "Supabase", "AI API"],
    status: "Completed",
    metric: "AI note insights & categorization",
    highlights: [
      "AI-assisted note analysis, summarization, and tagging",
      "Supabase backend with structured persistence and instant search",
      "Clean, responsive workspace built for keyboard-first speed",
    ],
    group: "Personal",
    tag: "AI SaaS · Personal",
    featured: true,
    github: "https://github.com/htonioni/smart-note-ai",
  },
  {
    title: "Personal Developer Portfolio",
    description:
      "This portfolio — engineered with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS with persistent dark/light theming and an inset sidebar shell.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    status: "Production",
    highlights: [
      "Inset app-frame architecture with responsive drawer navigation",
      "Zero-flash system/manual dark mode persistence",
      "Static prerendering and SEO metadata + sitemap generation",
    ],
    group: "Personal",
    tag: "Personal",
    github: "https://github.com/htonioni/hugo_tonioni-portfolio",
  },
  {
    title: "PiSocial — Social Feed Platform",
    description:
      "Full-stack social platform study with REST API integration, user authentication, post publishing, and interactive likes and comments.",
    tech: ["React", "Vite", "REST API", "JavaScript", "CSS3"],
    status: "In Development",
    highlights: [
      "Authentication flow and user session handling",
      "Post creation, feed rendering, and social interactions",
    ],
    group: "Studies",
    tag: "Full-Stack Study",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/pisocial-page-react_rest",
  },
  {
    title: "VidFlow — Video Streaming Platform",
    description:
      "Video streaming interface backed by Node.js and Express, supporting video uploads, category filtering, and search.",
    tech: ["Node.js", "Express.js", "JavaScript", "HTML5", "CSS3"],
    status: "Completed",
    highlights: [
      "Node.js + Express backend serving categorized video streams",
      "Search and responsive player layout",
    ],
    group: "Studies",
    tag: "Full-Stack Study",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/Alura/videoplataform-nodejs",
  },
  {
    title: "ByteBank TypeScript",
    description:
      "Financial account management application focused on strict TypeScript typing, object-oriented domain modeling, and transaction history.",
    tech: ["TypeScript", "OOP", "HTML5", "CSS3"],
    status: "Completed",
    highlights: [
      "Type-safe financial transactions and input validation",
      "Object-oriented architecture in strict TypeScript",
    ],
    group: "Studies",
    tag: "TypeScript Study",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/Alura/bytebank-typescript",
  },
  {
    title: "Task List Manager",
    description:
      "Task management app built with React and Tailwind CSS supporting categorization, due dates, filtering, and localStorage persistence.",
    tech: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    status: "Completed",
    highlights: [
      "CRUD task workflows with category and search filters",
      "Persistent browser storage with zero backend overhead",
    ],
    group: "Studies",
    tag: "React Study",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/task-list-react",
  },
  {
    title: "Organo — Team Directory",
    description:
      "React application for organizing engineering and business teams by department with dynamic roster cards.",
    tech: ["React", "JavaScript", "SCSS"],
    status: "Completed",
    highlights: [
      "Department-based team grouping and member creation",
      "Component-driven SCSS styling",
    ],
    group: "Studies",
    tag: "React Study",
    github: "https://github.com/htonioni/Estudos-React/tree/main/organo-react",
  },
  {
    title: "Feed Content Platform",
    description:
      "Social feed interface built with reusable React components, Vite, and mobile-first responsive layouts.",
    tech: ["React", "Vite", "CSS3", "JavaScript"],
    status: "Completed",
    highlights: [
      "Composable feed and comment components",
      "Fast Vite build and mobile-first layout",
    ],
    group: "Studies",
    tag: "React Study",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/feed-content-react",
  },
  {
    title: "Focus Timer — Pomodoro",
    description:
      "Productivity timer implementing the Pomodoro technique with custom intervals, Web Audio API alerts, and ambient soundscapes.",
    tech: ["JavaScript", "Web Audio API", "HTML5", "CSS3"],
    status: "Completed",
    highlights: [
      "Customizable focus/break cycles with Web Audio notifications",
      "Integrated session task tracking",
    ],
    group: "Studies",
    tag: "Vanilla JS",
    github:
      "https://github.com/htonioni/Estudos-React/tree/main/Alura/focus-pomodoro-timer",
  },
];

const categories: Category[] = ["All", "Enterprise", "Personal", "Studies"];

const statusBadge = (status: Project["status"]) => {
  if (status === "Production") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/70";
  }
  if (status === "In Development") {
    return "bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/70";
  }
  return "bg-zinc-100 text-zinc-700 border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.group === activeCategory);

  const featuredProjects = filtered.filter((p) => p.featured);
  const archiveProjects = filtered.filter((p) => !p.featured);

  return (
    <Container className="py-2 lg:py-4">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <header className="space-y-4 pb-8 border-b border-zinc-200/80 dark:border-zinc-800">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Selected Work
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <Heading className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Projects &amp; Case Studies
              </Heading>
              <Paragraph className="text-base sm:text-lg">
                Enterprise tools shipped at Embraer, AI-powered web apps, and
                open-source engineering studies.
              </Paragraph>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800 self-start flex-shrink-0 overflow-x-auto max-w-full"
            >
              {categories.map((cat) => {
                const count =
                  cat === "All"
                    ? projects.length
                    : projects.filter((p) => p.group === cat).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      active
                        ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-zinc-400 dark:text-zinc-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Featured Work */}
        {featuredProjects.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Featured Highlights
              </h2>
            </div>

            <div className="space-y-5">
              {featuredProjects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                        {project.tag}
                      </span>
                      {project.metric && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-700">
                            ·
                          </span>
                          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                            {project.metric}
                          </span>
                        </>
                      )}
                    </div>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${statusBadge(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <Heading as="h3" className="text-xl sm:text-2xl font-bold">
                        {project.title}
                      </Heading>
                      <Paragraph className="text-sm sm:text-base">
                        {project.description}
                      </Paragraph>
                    </div>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start flex-shrink-0 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-blue-600 dark:bg-zinc-100 dark:hover:bg-blue-500 text-white dark:text-zinc-900 dark:hover:text-white text-xs font-medium transition-colors"
                      >
                        <FaGithub size={14} />
                        <span>Source</span>
                        <FiArrowUpRight size={13} />
                      </a>
                    )}
                  </div>

                  <ul className="mt-5 grid sm:grid-cols-3 gap-3 pt-5 border-t border-zinc-100 dark:border-zinc-800/80">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/70 text-zinc-700 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Compact Grid for Additional Projects & Studies */}
        {archiveProjects.length > 0 && (
          <section className="space-y-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {featuredProjects.length > 0
                ? "More Projects & Engineering Studies"
                : `${activeCategory} Projects`}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {archiveProjects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-800/30 p-5 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {project.tag}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${statusBadge(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {project.title}
                      </h3>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 flex-shrink-0 transition-colors"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <FaGithub size={15} />
                          <FiArrowUpRight size={13} />
                        </a>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-700/70 text-zinc-600 dark:text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Domain Summary Strip */}
        <section className="pt-8 border-t border-zinc-200/80 dark:border-zinc-800 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/30 p-5">
            <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3">
              <FiCpu size={16} />
            </div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              SaaS &amp; AI Products
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Building custom SaaS systems and reliable LLM-powered automations
              at Automate Army.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/30 p-5">
            <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3">
              <FiBriefcase size={16} />
            </div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Enterprise Delivery
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              2 years at Embraer shipping internal automation and customer-facing
              Salesforce solutions.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/30 p-5">
            <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3">
              <FiLayers size={16} />
            </div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              End-to-End Stack
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              TypeScript, React, Next.js, Node.js, PostgreSQL/Supabase, GCP, and
              Vercel.
            </p>
          </div>
        </section>
      </div>
    </Container>
  );
}
