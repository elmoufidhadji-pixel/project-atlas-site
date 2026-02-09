"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { IconCart, IconChevronDown, IconMenu, IconUser } from "@/components/ui/icons";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PRODUCTS } from "@/data/products";
import { SUPPORT_ARTICLES } from "@/data/supportArticles";
import { USE_CASES } from "@/data/useCases";
import { cn } from "@/lib/utils";

type MegaItem = { label: string; href: string; meta?: string };
type MegaColumn = { title: string; items: MegaItem[] };
type NavItem = { label: string; href: string; columns?: MegaColumn[] };

const PRODUCT_PREVIEWS: MegaItem[] = PRODUCTS.slice(0, 5).map((p) => ({
  label: p.name,
  href: `/trackers/${p.slug}`,
  meta: p.tagline,
}));

const SUPPORT_SHORT: MegaItem[] = SUPPORT_ARTICLES.slice(0, 3).map((a) => ({
  label: a.title,
  href: `/support/${a.slug}`,
  meta: a.category,
}));

const USE_CASE_PREVIEWS: MegaItem[] = USE_CASES.slice(0, 3).map((u) => ({
  label: u.title,
  href: `/use-cases/${u.slug}`,
  meta: u.summary,
}));

const NAV_ITEMS: NavItem[] = [
  {
    label: "Traceurs GPS",
    href: "/trackers",
    columns: [
      { title: "Nos modèles", items: PRODUCT_PREVIEWS },
      {
        title: "Guides rapides",
        items: [
          { label: "Comparateur", href: "/compare", meta: "Tableau détaillé" },
          { label: "Quiz express", href: "/quiz", meta: "3 questions, 1 reco" },
          { label: "Support", href: "/support", meta: "FAQ + diagnostic" },
        ],
      },
    ],
  },
  {
    label: "E-santé animale",
    href: "/use-cases/animal-guardian",
    columns: [
      {
        title: "Solutions",
        items: [
          { label: "Atlas Biotracker", href: "/trackers/biotracker", meta: "Suivi santé + GPS" },
          { label: "Atlas Mini", href: "/trackers/mini", meta: "Ultra léger pour colliers" },
        ],
      },
      {
        title: "Cas d’usage",
        items: [
          { label: "Animaux & bien-être", href: "/use-cases/animal-guardian" },
          { label: "Sécurité famille", href: "/use-cases/family-share" },
        ],
      },
    ],
  },
  {
    label: "Pro",
    href: "/use-cases/fleet-pro",
    columns: [
      {
        title: "Scénarios",
        items: [
          { label: "Gestion de flotte", href: "/use-cases/fleet-pro" },
          { label: "Livraison & dépôt", href: "/use-cases/delivery-windows" },
          { label: "Mobilité douce", href: "/use-cases/bike-commute" },
        ],
      },
      {
        title: "Outils",
        items: [
          { label: "Tableau de bord compte", href: "/account", meta: "Commandes, abonnements" },
          { label: "Comparer", href: "/compare" },
          { label: "Diagnostic", href: "/support/diagnostic" },
        ],
      },
    ],
  },
  {
    label: "Ressources",
    href: "/support",
    columns: [
      { title: "Aide rapide", items: SUPPORT_SHORT },
      { title: "Articles & use cases", items: USE_CASE_PREVIEWS },
    ],
  },
];

function Logo() {
  return (
    <Link
      href="/"
      className="focus-visible:ring-ring inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-hidden"
    >
      <span
        aria-hidden="true"
        className="size-7 rounded-md bg-linear-to-br from-slate-900 via-slate-700 to-sky-500 shadow-sm"
      />
      <span>Atlas</span>
    </Link>
  );
}

function MegaPanel({ columns }: { columns?: MegaColumn[] }) {
  if (!columns?.length) return null;

  return (
    <div className="absolute left-0 top-full mt-2 w-[min(960px,calc(100vw-2rem))] rounded-2xl border bg-background/95 p-4 shadow-2xl ring-1 ring-border/70 backdrop-blur">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {columns.map((col) => (
          <div key={col.title} className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {col.title}
            </p>
            <div className="space-y-2">
              {col.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block rounded-xl border border-transparent px-3 py-2 transition hover:border-border hover:bg-muted/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="text-muted-foreground text-xs">→</span>
                  </div>
                  {item.meta ? (
                    <p className="text-muted-foreground text-xs leading-relaxed">{item.meta}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesktopNav() {
  const pathname = usePathname();
  const [active, setActive] = React.useState<string | null>(null);

  return (
    <div className="relative hidden items-center gap-1 md:flex" onMouseLeave={() => setActive(null)}>
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
        const hasMega = Boolean(item.columns?.length);
        const open = active === item.label && hasMega;

        return (
          <div key={item.href} className="relative">
            <Link
              href={item.href}
              onMouseEnter={() => hasMega && setActive(item.label)}
              onFocus={() => hasMega && setActive(item.label)}
              className={cn(
                "text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
                isActive && "text-foreground",
              )}
              aria-haspopup={hasMega ? "menu" : undefined}
              aria-expanded={open}
            >
              {item.label}
              {hasMega ? (
                <IconChevronDown
                  className={cn(
                    "size-3.5 text-muted-foreground transition",
                    open && "rotate-180 text-foreground",
                  )}
                />
              ) : null}
            </Link>
            {open ? <MegaPanel columns={item.columns} /> : null}
          </div>
        );
      })}
    </div>
  );
}

function HeaderActions({ className }: { className?: string }) {
  const [cartCount, setCartCount] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/cart", { cache: "no-store" });
        const json = (await res.json()) as { totalQuantity?: number };
        if (cancelled) return;
        setCartCount(Math.max(0, Number(json.totalQuantity ?? 0) || 0));
      } catch {
        // Ignore: keep last known value.
      }
    }

    void load();
    const id = window.setInterval(load, 10_000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <ThemeToggle />
      <Button asChild variant="ghost" size="icon" aria-label="Compte">
        <Link href="/account">
          <IconUser className="size-4" />
        </Link>
      </Button>
      <Button asChild variant="ghost" size="icon" aria-label="Panier">
        <Link href="/cart">
          <span className="relative">
            <IconCart className="size-4" />
            {cartCount > 0 ? (
              <span className="bg-primary text-primary-foreground absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full px-1 text-[10px] leading-4">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            ) : null}
          </span>
        </Link>
      </Button>
    </div>
  );
}

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Ouvrir le menu">
          <IconMenu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="p-0">
        <SheetHeader className="px-4 py-4">
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <div className="grid gap-3 px-4 pb-6">
          {NAV_ITEMS.map((item) => (
            <div key={item.href} className="rounded-xl border border-border/70 p-3">
              <Link className="text-sm font-semibold" href={item.href}>
                {item.label}
              </Link>
              {item.columns ? (
                <div className="mt-3 space-y-3">
                  {item.columns.map((col) => (
                    <div key={col.title} className="space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {col.title}
                      </p>
                      <div className="grid gap-1">
                        {col.items.map((sub) => (
                          <Link
                            key={sub.href}
                            className="rounded-lg px-3 py-2 text-sm hover:bg-muted"
                            href={sub.href}
                          >
                            <span className="block font-medium">{sub.label}</span>
                            {sub.meta ? (
                              <span className="text-muted-foreground block text-xs leading-relaxed">
                                {sub.meta}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-background/80 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
      <a
        href="#main"
        className="bg-background text-foreground focus-visible:ring-ring sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus-visible:ring-2 focus-visible:outline-hidden"
      >
        Aller au contenu
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <Logo />
          <DesktopNav />
        </div>

        <HeaderActions className="hidden md:flex" />

        <div className="flex items-center gap-1 md:hidden">
          <HeaderActions />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
