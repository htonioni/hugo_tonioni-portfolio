import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar, BackToTop, ThemeProvider, ConditionalFooter } from "@/components";

export const metadata: Metadata = {
  metadataBase: new URL("https://hugotonionidev.vercel.app"),
  title: {
    default: "Hugo Tonioni — Full-Stack Software Engineer",
    template: "%s | Hugo Tonioni",
  },
  description:
    "Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Node.js, AI integrations, and scalable SaaS architecture.",
  keywords: [
    "Hugo Tonioni",
    "Full-Stack Software Engineer",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Salesforce Developer",
    "AI Integration",
  ],
  authors: [{ name: "Hugo Tonioni" }],
  creator: "Hugo Tonioni",
  publisher: "Hugo Tonioni",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hugotonionidev.vercel.app",
    siteName: "Hugo Tonioni Portfolio",
    title: "Hugo Tonioni — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building scalable SaaS products, AI workflows, and enterprise web applications.",
    images: [
      {
        url: "/images/home_profile.JPEG",
        width: 1095,
        height: 1072,
        alt: "Hugo Tonioni — Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hugo Tonioni — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building scalable SaaS products, AI workflows, and enterprise web applications.",
    images: ["/images/home_profile.JPEG"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'system';
                  const resolved = theme === 'system'
                    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                    : theme;
                  document.documentElement.classList.remove('light', 'dark');
                  document.documentElement.classList.add(resolved);
                } catch (e) {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${sans.variable} ${mono.variable} font-sans antialiased h-dvh overflow-hidden bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200`}
      >
        <ThemeProvider>
          <div className="flex h-dvh bg-zinc-100 dark:bg-zinc-950">
            <Navbar />
            {/* Inset wrapper keeping the signature rounded top-left canvas */}
            <div
              id="scroll-root"
              className="flex-1 md:pl-2 md:pt-2 bg-zinc-100 dark:bg-zinc-950 overflow-y-auto min-w-0"
            >
              <div className="flex flex-col bg-white dark:bg-zinc-900 min-h-full md:rounded-tl-2xl border border-transparent md:border-zinc-200/80 dark:md:border-zinc-800 shadow-sm">
                <main className="flex-1 px-5 pt-16 pb-10 md:px-10 md:py-10 lg:px-14 lg:py-12">
                  {children}
                </main>
                <ConditionalFooter />
              </div>
            </div>
          </div>
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
