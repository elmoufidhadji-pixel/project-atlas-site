"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { IconCart, IconMenu, IconUser } from "@/components/ui/icons";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCartStore } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/trackers", label: "Trackers" },
  { href: "/use-cases/animal-guardian", label: "Animaux" },
  { href: "/use-cases/fleet-pro", label: "Pro" },
  { href: "/compare", label: "Comparer" },
  { href: "/support", label: "Support" },
] as const;

function Logo() {
  return (
    <Link
      href="/"
      className="focus-visible:ring-ring inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-hidden"
    >
      <span
        aria-hidden="true"
        className="size-7 rounded-md bg-linear-to-br from-indigo-500 via-cyan-400 to-emerald-400 shadow-sm"
      />
      <span>Atlas</span>
    </Link>
  );
}

function HeaderNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center gap-1", className)} aria-label="Primary">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
              isActive && "text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function HeaderActions({ className }: { className?: string }) {
  const cartCount = useCartStore((s) => s.lines.reduce((acc, l) => acc + l.qty, 0));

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

export function SiteHeader() {
  return (
    <header className="bg-background/70 supports-[backdrop-filter]:bg-background/55 sticky top-0 z-50 border-b backdrop-blur">
      <a
        href="#main"
        className="bg-background text-foreground focus-visible:ring-ring sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus-visible:ring-2 focus-visible:outline-hidden"
      >
        Aller au contenu
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <Logo />
          <HeaderNav className="hidden md:flex" />
        </div>

        <HeaderActions className="hidden md:flex" />

        <div className="flex items-center gap-1 md:hidden">
          <HeaderActions />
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
              <div className="grid gap-1 px-2 pb-4">
                {NAV_ITEMS.map((item) => (
                  <Button key={item.href} asChild variant="ghost" className="justify-start">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
