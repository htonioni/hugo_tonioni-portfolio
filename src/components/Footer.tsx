"use client";
import React from "react";
import Link from "next/link";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Email",
      href: "mailto:htonioni@outlook.com",
      icon: FaEnvelope,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/htonioni",
      icon: FaLinkedin,
    },
    {
      name: "GitHub",
      href: "https://github.com/htonioni",
      icon: FaGithub,
    },
  ];

  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
      <div className="max-w-5xl mx-auto px-5 py-8 md:px-10 lg:px-14">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Hugo Tonioni
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Full-Stack Software Engineer · São Paulo, Brazil
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav className="flex items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <Link
                href="/about"
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                About
              </Link>
              <Link
                href="/projects"
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                Contact
              </Link>
            </nav>

            <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block" />

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="p-1.5 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-zinc-200/60 dark:border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-500">
          <p>&copy; {currentYear} Hugo Tonioni. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
