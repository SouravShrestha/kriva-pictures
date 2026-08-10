"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import SunIcon from "@/components/icons/SunIcon";
import MoonIcon from "@/components/icons/MoonIcon";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Hydration-safe mount detection has no effect-free alternative; see
    // https://github.com/facebook/react/issues/34743
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Prevent hydration mismatch - render placeholder with same dimensions
    return <div className="w-9 h-9" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex-shrink-0 flex items-center justify-center cursor-pointer p-2 rounded-full transition-colors"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        // Sun icon for dark mode (click to switch to light)
        <SunIcon className="w-[18px] h-[18px] text-mainText" />
      ) : (
        // Moon icon for light mode (click to switch to dark)
        <MoonIcon className="w-[18px] h-[18px] text-mainText" />
      )}
    </button>
  );
};

export default ThemeToggle;
