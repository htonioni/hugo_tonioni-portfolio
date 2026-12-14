import React from "react";

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
}

export const Paragraph: React.FC<ParagraphProps> = ({ 
  children, 
  className = "" 
}) => {
  const baseClasses = "text-zinc-600 dark:text-zinc-400 leading-relaxed";
  const finalClasses = `${baseClasses} ${className}`;

  return (
    <p className={finalClasses}>
      {children}
    </p>
  );
};