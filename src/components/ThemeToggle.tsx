"use client";
import React from "react";
import { useTheme } from "./ThemeProvider";
import { IoMdSunny, IoMdMoon } from "react-icons/io";

export const ThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const themes = [
    {
      value: "light" as const,
      label: "Light",
      icon: IoMdSunny,
    },
    {
      value: "dark" as const,
      label: "Dark",
      icon: IoMdMoon,
    },
  ];

  return (
    <div className="inline-flex items-center gap-0.5 bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-zinc-800 rounded-lg p-0.5">
      {themes.map((themeOption) => {
        const Icon = themeOption.icon;
        const isActive =
          theme === themeOption.value ||
          (theme === "system" && resolvedTheme === themeOption.value);

        return (
          <button
            key={themeOption.value}
            onClick={() => setTheme(themeOption.value)}
            className={`
              relative flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150
              ${
                isActive
                  ? "bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }
            `}
            aria-label={`Switch to ${themeOption.label} theme`}
            title={`${themeOption.label} theme`}
          >
            <Icon size={14} />
            <span>{themeOption.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const SimpleThemeToggle = ThemeToggle;
