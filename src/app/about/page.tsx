import type { Metadata } from "next";
import { Container, Heading, Paragraph, Highlight } from "@/components";
import {
  FiDownload,
  FiBriefcase,
  FiGlobe,
  FiCode,
  FiServer,
  FiCloud,
  FiLayers,
  FiTool,
  FiMessageSquare,
} from "react-icons/fi";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiNestjs,
  SiPython,
  SiPostgresql,
  SiSupabase,
  SiGooglecloud,
  SiVercel,
  SiSalesforce,
  SiGit,
  SiGithub,
  SiBitbucket,
  SiJira,
  SiConfluence,
  SiZendesk,
} from "react-icons/si";
import type { IconType } from "react-icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, professional experience, and technical toolkit of Hugo Tonioni — Full-Stack Software Engineer.",
};

type SkillItem = { name: string; icon?: IconType };

const skillGroups: {
  title: string;
  subtitle: string;
  icon: IconType;
  items: SkillItem[];
}[] = [
  {
    title: "Frontend Engineering",
    subtitle: "Interfaces & client architecture",
    icon: FiCode,
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss3 },
      { name: "Responsive Design" },
    ],
  },
  {
    title: "Backend & Databases",
    subtitle: "APIs, services & data modeling",
    icon: FiServer,
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Python", icon: SiPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "REST APIs" },
      { name: "Database Design" },
      { name: "Server Architecture" },
    ],
  },
  {
    title: "Cloud & AI Engineering",
    subtitle: "Deployment & LLM workflows",
    icon: FiCloud,
    items: [
      { name: "Google Cloud", icon: SiGooglecloud },
      { name: "Vercel", icon: SiVercel },
      { name: "LLM APIs" },
      { name: "Prompt Engineering" },
      { name: "MCP Integrations" },
      { name: "AI Workflows" },
      { name: "CI/CD Pipelines" },
    ],
  },
  {
    title: "Salesforce Platform",
    subtitle: "Enterprise CRM & custom clouds",
    icon: FiLayers,
    items: [
      { name: "Lightning Web Components", icon: SiSalesforce },
      { name: "Apex" },
      { name: "Experience Cloud" },
      { name: "SLDS" },
      { name: "Visualforce" },
      { name: "CRM Analytics" },
      { name: "Automation Flows" },
    ],
  },
  {
    title: "DevOps & Tooling",
    subtitle: "Collaboration & delivery",
    icon: FiTool,
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Bitbucket", icon: SiBitbucket },
      { name: "Jira", icon: SiJira },
      { name: "Confluence", icon: SiConfluence },
      { name: "Azure DevOps" },
      { name: "DBeaver" },
      { name: "Zendesk", icon: SiZendesk },
    ],
  },
  {
    title: "Languages",
    subtitle: "Spoken & written communication",
    icon: FiMessageSquare,
    items: [
      { name: "Portuguese — Native" },
      { name: "English — Fluent" },
      { name: "Spanish — Basic" },
    ],
  },
];

const experience = [
  {
    role: "Software Engineer",
    company: "Automate Army",
    period: "Nov 2025 — Present",
    current: true,
    summary:
      "Architecting and shipping custom full-stack SaaS applications and AI-powered business workflows.",
    bullets: [
      "Build scalable full-stack web systems with TypeScript, Next.js, React, Node.js, and Supabase (PostgreSQL).",
      "Implement reliable production AI workflows using LLM APIs, MCP integrations, and structured prompt engineering.",
      "Own end-to-end delivery across Google Cloud Platform and Vercel, collaborating directly with clients on architecture.",
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "Supabase", "GCP", "LLM APIs"],
  },
  {
    role: "Software Developer",
    company: "Embraer",
    period: "Jan 2024 — Nov 2025",
    current: false,
    summary:
      "Delivered enterprise web applications, Salesforce Experience Cloud solutions, and internal process automation.",
    bullets: [
      "Built a gamified event lead-capture application on Salesforce Experience Cloud that captured 200+ qualified leads at launch.",
      "Created automated sales quoting workflows that generated standardized PDF quotes and distributed them automatically.",
      "Developed full-stack features and RESTful integrations with JavaScript, TypeScript, React, NestJS, LWC, and Apex.",
    ],
    stack: ["TypeScript", "React", "NestJS", "Salesforce LWC", "Apex", "Azure DevOps"],
  },
];

export default function About() {
  return (
    <Container className="py-2 lg:py-4">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-zinc-200/80 dark:border-zinc-800">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
              About Me
            </p>
            <Heading className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Hugo Tonioni
            </Heading>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
              Full-Stack Software Engineer · TypeScript, Cloud &amp; AI
            </p>
          </div>

          <a
            href="/resume/HugoTonioni-resume.pdf"
            download="Hugo_Tonioni_Resume.pdf"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 bg-zinc-900 hover:bg-blue-600 dark:bg-zinc-100 dark:hover:bg-blue-500 text-white dark:text-zinc-900 dark:hover:text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
          >
            <FiDownload size={15} />
            <span>Download CV</span>
          </a>
        </header>

        {/* Bio Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Overview
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              How I build &amp; where I focus
            </p>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base leading-relaxed">
            <Paragraph>
              I&apos;m a{" "}
              <Highlight variant="secondary">
                Full-Stack Software Engineer
              </Highlight>{" "}
              specializing in TypeScript web applications and scalable SaaS
              products. At <Highlight variant="primary">Automate Army</Highlight>, I
              design and build custom full-stack platforms combining Next.js,
              React, Node.js, and Supabase with cloud infrastructure on GCP and
              Vercel.
            </Paragraph>
            <Paragraph>
              Much of my current work sits at the intersection of product
              engineering and{" "}
              <Highlight variant="secondary">practical AI integration</Highlight>{" "}
              — wiring LLM APIs, Model Context Protocol (MCP) tools, and
              deterministic backends into workflows teams rely on every day.
            </Paragraph>
            <Paragraph>
              Before that, I spent nearly two years at{" "}
              <Highlight variant="secondary">Embraer</Highlight>, where I built
              enterprise web tools, REST APIs, and Salesforce Experience Cloud
              applications that streamlined sales operations and captured
              hundreds of event leads.
            </Paragraph>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="pt-10 border-t border-zinc-200/80 dark:border-zinc-800 space-y-6">
          <div className="flex items-center gap-2.5">
            <FiBriefcase className="text-blue-600 dark:text-blue-400" size={18} />
            <Heading as="h2" className="text-2xl font-bold">
              Experience
            </Heading>
          </div>

          <div className="space-y-5">
            {experience.map((job) => (
              <div
                key={job.company}
                className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 p-6 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        {job.role}
                      </h3>
                      <span className="text-zinc-400">·</span>
                      <span className="text-base font-medium text-blue-600 dark:text-blue-400">
                        {job.company}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 self-start sm:self-auto font-mono text-xs px-2.5 py-1 rounded-md border ${
                      job.current
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800/70"
                        : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    {job.current && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                    )}
                    {job.period}
                  </span>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
                  {job.summary}
                </p>

                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 mb-5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack & Skills — Bento Grid */}
        <section className="pt-10 border-t border-zinc-200/80 dark:border-zinc-800 space-y-6">
          <div>
            <Heading as="h2" className="text-2xl font-bold">
              Tech Stack &amp; Skills
            </Heading>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Technologies and platforms I work with across the stack
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                        <GroupIcon size={17} />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {group.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map(({ name, icon: SkillIcon }) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/70 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-blue-400/60 dark:hover:border-blue-500/50 transition-colors"
                        >
                          {SkillIcon && (
                            <SkillIcon
                              size={13}
                              className="text-zinc-500 dark:text-zinc-400 flex-shrink-0"
                            />
                          )}
                          <span>{name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education & International Background */}
        <section className="pt-10 border-t border-zinc-200/80 dark:border-zinc-800 space-y-6">
          <div className="flex items-center gap-2.5">
            <FiGlobe className="text-blue-600 dark:text-blue-400" size={18} />
            <Heading as="h2" className="text-2xl font-bold">
              Education &amp; International Background
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Degree
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Expected Dec 2027
                </span>
              </div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                B.Sc. in Information Technology
              </h3>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                Estácio de Sá
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Focused on software engineering practices, algorithms, data
                structures, and distributed system design alongside full-time
                engineering work.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  International
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  2018 — 2019
                </span>
              </div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Cultural Exchange Program
              </h3>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                Sarasota, Florida · United States
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                One-year immersion program developing fluent English
                communication, volunteering on automation initiatives, and
                managing inventory operations with Excel and Zendesk.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Container>
  );
}
