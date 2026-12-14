"use client";
import React, { useState, useEffect } from "react";
import { IoMdArrowUp } from "react-icons/io";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Mostrar o botão quando o usuário rolar para baixo
  useEffect(() => {
    const el = document.getElementById("scroll-root");
    if (!el) return;
    const toggleVisibility = () => {
      if (el.scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    el.addEventListener("scroll", toggleVisibility, { passive: true });

    return () => el.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    document.getElementById("scroll-root")?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-20 p-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full shadow-md border border-zinc-800 dark:border-zinc-200 hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          aria-label="Back to top"
        >
          <IoMdArrowUp size={18} />
        </button>
      )}
    </>
  );
};