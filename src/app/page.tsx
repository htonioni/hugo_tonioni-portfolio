import { Container, Heading, Paragraph, Highlight } from "@/components";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin, FiDownload } from "react-icons/fi";
import {
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiSupabase,
  SiSalesforce,
  SiGooglecloud,
} from "react-icons/si";

const coreStack = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Supabase", icon: SiSupabase },
  { name: "Google Cloud", icon: SiGooglecloud },
  { name: "Salesforce", icon: SiSalesforce },
];

const snapshot = [
  {
    label: "Current Role",
    value: "Software Engineer",
    detail: "Automate Army · Full-Stack & AI",
  },
  {
    label: "Previous",
    value: "2 Years @ Embraer",
    detail: "Enterprise Apps & Salesforce",
  },
  {
    label: "Impact",
    value: "200+ Leads Captured",
    detail: "First corporate event launch",
  },
];

export default function Home() {
  return (
    <Container className="py-2 lg:py-6">
      <div className="max-w-5xl mx-auto space-y-14 lg:space-y-16">
        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/80 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Software Engineer at Automate Army</span>
              <span className="text-zinc-300 dark:text-zinc-600">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <FiMapPin size={12} /> Brazil
              </span>
            </div>

            <div className="space-y-3">
              <Heading className="text-4xl sm:text-5xl xl:text-[3.35rem] font-bold leading-[1.1]">
                Hi, I&apos;m <Highlight variant="primary">Hugo Tonioni</Highlight>
              </Heading>
              <Heading
                as="h2"
                className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-medium"
              >
                Full-Stack Software Engineer — SaaS, Cloud &amp; AI Systems
              </Heading>
            </div>

            <Paragraph className="text-base sm:text-lg leading-relaxed max-w-xl">
              I architect and ship production web applications using{" "}
              <Highlight variant="secondary">
                TypeScript, Next.js, React, and Node.js
              </Highlight>
              . From AI-powered SaaS workflows at Automate Army to enterprise
              Salesforce platforms at Embraer, I turn complex operational
              problems into clean, reliable software.
            </Paragraph>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-blue-600 dark:bg-zinc-100 dark:hover:bg-blue-500 text-white dark:text-zinc-900 dark:hover:text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
              >
                <span>View Projects</span>
                <FiArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-sm font-medium rounded-lg transition-colors"
              >
                <span>About Me</span>
              </Link>
              <a
                href="/resume/HugoTonioni-resume.pdf"
                download="Hugo_Tonioni_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 text-sm font-medium rounded-lg transition-colors"
              >
                <FiDownload size={15} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Profile Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/90 dark:border-zinc-800 p-3 shadow-sm">
              <div className="relative aspect-[4/4.3] w-full rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <Image
                  src="/images/home_profile.JPEG"
                  alt="Hugo Tonioni — Full-Stack Software Engineer"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 280px, 320px"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    Hugo Tonioni de Santana
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Full-Stack · TypeScript &amp; AI
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Contact →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Career Snapshot Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {snapshot.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/30 p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {item.label}
              </p>
              <p className="mt-1.5 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Core Technologies Bar */}
        <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Core Stack
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {coreStack.map(({ name, icon: Icon }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  <Icon className="text-zinc-500 dark:text-zinc-400" size={14} />
                  <span>{name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
