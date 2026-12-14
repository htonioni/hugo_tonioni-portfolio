"use client";
import { useState } from "react";
import { Container, Heading, Paragraph } from "@/components";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiClock,
  FiCalendar,
  FiCode,
  FiCpu,
} from "react-icons/fi";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "htonioni@outlook.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <Container className="py-2 lg:py-4">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <header className="space-y-3 pb-8 border-b border-zinc-200/80 dark:border-zinc-800">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Contact
          </p>
          <Heading className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Let&apos;s Connect
          </Heading>
          <Paragraph className="text-base sm:text-lg max-w-2xl">
            Have a full-stack product to build, an AI workflow to integrate, or
            an engineering role in mind? Reach out directly — I typically reply
            within 24 hours.
          </Paragraph>
        </header>

        {/* Direct Channels */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Email Card with Copy action */}
          <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <FaEnvelope size={16} />
                </div>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <FiCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Email
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Fastest way to reach me
              </p>
            </div>

            <a
              href={`mailto:${email}`}
              className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 inline-flex items-center justify-between text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <span className="truncate">{email}</span>
              <FiArrowUpRight size={15} className="flex-shrink-0" />
            </a>
          </div>

          {/* LinkedIn Card */}
          <a
            href="https://linkedin.com/in/htonioni"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors shadow-sm"
          >
            <div>
              <div className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                <FaLinkedin size={17} />
              </div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                LinkedIn
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Professional network &amp; updates
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <span>in/htonioni</span>
              <FiArrowUpRight size={15} />
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href="https://github.com/htonioni"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors shadow-sm"
          >
            <div>
              <div className="h-9 w-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 flex items-center justify-center text-zinc-800 dark:text-zinc-200 mb-4">
                <FaGithub size={17} />
              </div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                GitHub
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Open-source repositories &amp; code
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <span>@htonioni</span>
              <FiArrowUpRight size={15} />
            </div>
          </a>
        </section>

        {/* Availability & Timezone Strip */}
        <section className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/30 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Availability &amp; Location
            </h2>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/70 px-2.5 py-1 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Open to remote opportunities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
                <FiMapPin size={16} />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Location
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                  São Paulo, Brazil
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
                <FiClock size={16} />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Timezone
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                  UTC-3 (BRT) · US/EU overlap
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
                <FiCalendar size={16} />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Working Hours
                </p>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                  8:00 AM — 6:00 PM BRT
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How We Can Work Together */}
        <section className="space-y-5">
          <Heading as="h2" className="text-xl font-bold">
            What I Can Help With
          </Heading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <FiCode className="text-blue-600 dark:text-blue-400" size={17} />
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Full-Stack SaaS Engineering
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>TypeScript, Next.js &amp; React web applications</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>Node.js / NestJS APIs &amp; PostgreSQL / Supabase</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>Cloud deployments on Vercel &amp; Google Cloud</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <FiCpu className="text-blue-600 dark:text-blue-400" size={17} />
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  AI Workflows &amp; Enterprise Automation
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>LLM integrations, MCP tooling &amp; prompt pipelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>Salesforce Experience Cloud, LWC &amp; Apex</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>Internal business process &amp; document automation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 dark:bg-zinc-800/70 text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Ready to build something solid?
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Drop me an email or connect on LinkedIn and I&apos;ll get back to
              you within a day.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
            >
              <FaEnvelope size={14} />
              <span>Send Email</span>
            </a>
            <a
              href="https://linkedin.com/in/htonioni"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium border border-white/15 transition-colors"
            >
              <FaLinkedin size={14} />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </div>
    </Container>
  );
}
