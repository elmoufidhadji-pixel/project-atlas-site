"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { IconMoon, IconSun } from "@/components/ui/icons";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={mounted ? (isDark ? "Passer en thème clair" : "Passer en thème sombre") : "Basculer le thème"}
      onClick={mounted ? () => setTheme(isDark ? "light" : "dark") : undefined}
      disabled={!mounted}
    >
      {mounted ? (
        isDark ? (
          <IconSun className="size-4" />
        ) : (
          <IconMoon className="size-4" />
        )
      ) : (
        <IconMoon className="size-4" />
      )}
    </Button>
  );
}
