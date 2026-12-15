"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      size="default"
      disabled={!mounted}
      aria-label={
        mounted
          ? isDark
            ? "فعال‌کردن تم روشن"
            : "فعال‌کردن تم تیره"
          : "تغییر تم"
      }
      title={mounted ? (isDark ? "حالت روشن" : "حالت تیره") : "تغییر تم"}
      className={className}
    >
      {mounted ? (
        isDark ? (
          <Sun aria-hidden="true" className="" />
        ) : (
          <Moon aria-hidden="true" className="" />
        )
      ) : (
        <span aria-hidden="true" className="" />
      )}
    </Button>
  );
}
