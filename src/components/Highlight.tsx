import React from "react";

interface HighlightProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "accent";
}

export const Highlight: React.FC<HighlightProps> = ({
  children,
  className = "",
  variant = "primary",
}) => {
  const variants = {
    primary: "text-blue-600 dark:text-blue-400 font-semibold",
    secondary: "text-zinc-900 dark:text-zinc-100 font-semibold",
    accent:
      "text-zinc-900 dark:text-zinc-100 font-medium underline decoration-blue-500/40 decoration-2 underline-offset-4",
  };

  return <span className={`${variants[variant]} ${className}`}>{children}</span>;
};
