"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="h-10 rounded-full border-white/10 bg-white/6 px-4 text-white/80 hover:border-white/20 hover:bg-white/10 hover:text-white dark:bg-white/6"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <SunMedium className="size-4" /> : <MoonStar className="size-4" />}
      {isDark ? "Light mode" : "Dark mode"}
    </Button>
  );
}
