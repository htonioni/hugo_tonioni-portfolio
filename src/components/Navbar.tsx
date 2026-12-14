"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  IoMdHome,
  IoMdPerson,
  IoMdFolder,
  IoMdMail,
  IoMdMenu,
  IoMdClose,
} from "react-icons/io";
import { FaLinkedin, FaGithub, FaFileDownload } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "/", label: "Home", icon: IoMdHome },
  { href: "/about", label: "About", icon: IoMdPerson },
  { href: "/projects", label: "Projects", icon: IoMdFolder },
  { href: "/contact", label: "Contact", icon: IoMdMail },
];

const socialItems = [
  {
    href: "https://linkedin.com/in/htonioni",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://github.com/htonioni",
    label: "GitHub",
    icon: FaGithub,
  },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile Floating Top Trigger */}
      {!isMobileMenuOpen && (
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden fixed top-3.5 left-4 z-50 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/90 dark:bg-zinc-900/90 backdrop-blur text-zinc-900 dark:text-zinc-100 shadow-sm border border-zinc-200 dark:border-zinc-800"
          aria-label="Open navigation menu"
        >
          <IoMdMenu size={20} />
          <span className="text-xs font-medium">Menu</span>
        </button>
      )}

      {/* Sidebar */}
      <aside
        className={`
          w-64 lg:w-60 xl:w-64 h-dvh flex flex-col flex-shrink-0
          bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100
          fixed md:relative z-40 transition-transform duration-300 ease-in-out
          border-r border-zinc-200/70 dark:border-zinc-800/80 md:border-r-0
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <nav className="flex flex-col h-full px-4 py-6 justify-between">
          <div className="space-y-6 overflow-y-auto">
            {/* Profile Header */}
            <div className="flex items-center justify-between gap-3 px-2">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="relative flex-shrink-0">
                  <Image
                    src="/images/mini_profile.png"
                    alt="Hugo Tonioni"
                    width={42}
                    height={42}
                    className="rounded-full ring-1 ring-zinc-300 dark:ring-zinc-700 object-cover"
                  />
                  <span
                    className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-100 dark:ring-zinc-950"
                    title="Available for projects"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Hugo Tonioni
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    Software Engineer
                  </p>
                </div>
              </Link>

              {isMobileMenuOpen && (
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="md:hidden p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors"
                  aria-label="Close mobile menu"
                >
                  <IoMdClose size={18} />
                </button>
              )}
            </div>

            {/* Primary Navigation */}
            <div>
              <p className="px-3 mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Navigation
              </p>
              <ul className="space-y-1">
                {navItems.map(({ href, label, icon: Icon }) => {
                  const active = isActive(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                          active
                            ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-zinc-200/80 dark:ring-zinc-800"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-900/60"
                        }`}
                      >
                        <Icon
                          size={18}
                          className={
                            active
                              ? "text-blue-600 dark:text-blue-400 flex-shrink-0"
                              : "text-zinc-400 dark:text-zinc-500 flex-shrink-0"
                          }
                        />
                        <span>{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* External Links & CV */}
            <div>
              <p className="px-3 mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Connect
              </p>
              <ul className="space-y-1">
                {socialItems.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-3 py-2 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-900/60 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          size={16}
                          className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors"
                        />
                        <span>{label}</span>
                      </span>
                      <FiArrowUpRight
                        size={14}
                        className="text-zinc-400 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/resume/HugoTonioni-resume.pdf"
                    download="Hugo_Tonioni_Resume.pdf"
                    className="group flex items-center justify-between px-3 py-2 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-900/60 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <FaFileDownload
                        size={15}
                        className="text-zinc-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                      />
                      <span>Resume PDF</span>
                    </span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      PDF
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Theme Switcher */}
          <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between px-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Theme
            </span>
            <ThemeToggle />
          </div>
        </nav>
      </aside>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-[1px] z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};
