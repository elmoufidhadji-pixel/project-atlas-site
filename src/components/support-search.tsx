"use client";

import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SupportArticle } from "@/lib/types";

function categoriesFrom(articles: SupportArticle[]) {
  return Array.from(new Set(articles.map((a) => a.category))).sort((a, b) =>
    a.localeCompare(b, "fr-FR"),
  );
}

export function SupportSearch({ articles }: { articles: SupportArticle[] }) {
  const categories = React.useMemo(() => categoriesFrom(articles), [articles]);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");

  const results = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    return articles.filter((a) => {
      const matchesCategory = category === "all" ? true : a.category === category;
      const matchesQuery = !q
        ? true
        : `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [articles, category, query]);

  return (
    <div className="space-y-4">
      <div className="bg-muted/20 grid gap-2 rounded-xl border p-3 md:grid-cols-[1fr_260px_auto] md:items-center">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher (installation, abonnement, batterie)…"
          aria-label="Rechercher un article support"
        />

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger aria-label="Filtrer par catégorie">
            <SelectValue placeholder="Catégorie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les catégories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button asChild variant="outline">
          <Link href="/support/diagnostic">Diagnostic</Link>
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {results.map((a) => (
          <Card key={a.slug} className="hover:bg-muted/30 transition-colors">
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">{a.title}</CardTitle>
              <p className="text-muted-foreground text-sm">{a.summary}</p>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <p className="text-muted-foreground text-xs">{a.category}</p>
              <Button asChild variant="ghost" className="px-0">
                <Link href={`/support/${a.slug}`}>Lire</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          Aucun article ne correspond. Essayez une autre recherche.
        </p>
      ) : null}
    </div>
  );
}
