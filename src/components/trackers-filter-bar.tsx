"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Option = { value: string; label: string };

export function TrackersFilterBar({
  useCaseOptions,
  placeholder = "Rechercher (nom, usage)…",
}: {
  useCaseOptions: Option[];
  placeholder?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("q") ?? "";
  const initialUseCase = searchParams.get("useCase") ?? "all";

  const [query, setQuery] = React.useState(initialQuery);
  const [useCase, setUseCase] = React.useState(initialUseCase);
  const [isPending, startTransition] = React.useTransition();

  React.useEffect(() => {
    setQuery(initialQuery);
    setUseCase(initialUseCase);
  }, [initialQuery, initialUseCase]);

  const apply = React.useCallback(() => {
    const next = new URLSearchParams();
    const q = query.trim();
    if (q) next.set("q", q);
    if (useCase && useCase !== "all") next.set("useCase", useCase);

    const url = next.size ? `${pathname}?${next.toString()}` : pathname;
    startTransition(() => router.push(url));
  }, [pathname, query, router, useCase]);

  const reset = React.useCallback(() => {
    setQuery("");
    setUseCase("all");
    startTransition(() => router.push(pathname));
  }, [pathname, router]);

  return (
    <div className="bg-muted/20 rounded-xl border p-3">
      <div className="grid gap-2 md:grid-cols-[1fr_240px_auto_auto] md:items-center">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Rechercher un tracker"
          onKeyDown={(e) => {
            if (e.key === "Enter") apply();
          }}
        />

        <Select value={useCase} onValueChange={setUseCase}>
          <SelectTrigger aria-label="Filtrer par usage" className="w-full">
            <SelectValue placeholder="Usage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les usages</SelectItem>
            {useCaseOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button type="button" onClick={apply} disabled={isPending}>
          Appliquer
        </Button>
        <Button type="button" variant="ghost" onClick={reset} disabled={isPending}>
          Réinitialiser
        </Button>
      </div>
    </div>
  );
}
