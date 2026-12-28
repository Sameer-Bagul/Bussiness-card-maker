"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-border text-fg-secondary hover:text-fg hover:border-border-strong transition-colors cursor-pointer"
    >
      {isLight ? (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
      ) : (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
      )}
    </button>
  );
}
