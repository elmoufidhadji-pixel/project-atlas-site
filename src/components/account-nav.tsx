import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { clearDemoSession } from "@/lib/auth";

export type AccountSection =
  | "overview"
  | "orders"
  | "billing"
  | "subscriptions"
  | "devices"
  | "support";

const NAV: Array<{ id: AccountSection; href: string; label: string }> = [
  { id: "overview", href: "/account", label: "Aperçu" },
  { id: "orders", href: "/account/orders", label: "Commandes" },
  { id: "billing", href: "/account/billing", label: "Facturation" },
  { id: "subscriptions", href: "/account/subscriptions", label: "Abonnements" },
  { id: "devices", href: "/account/devices", label: "Appareils" },
  { id: "support", href: "/account/support", label: "Support" },
];

async function logoutAction() {
  "use server";
  await clearDemoSession();
  redirect("/");
}

export function AccountNav({ current }: { current: AccountSection }) {
  return (
    <aside className="space-y-4">
      <div className="space-y-1">
        <p className="text-sm font-semibold tracking-tight">Compte</p>
        <p className="text-muted-foreground text-xs">Session démo (mock)</p>
      </div>

      <nav className="grid gap-1" aria-label="Account">
        {NAV.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "text-muted-foreground hover:text-foreground hover:bg-muted/40 rounded-lg px-3 py-2 text-sm transition-colors",
              item.id === current && "bg-muted text-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <form action={logoutAction}>
        <Button type="submit" variant="outline" className="w-full justify-start">
          Déconnexion (mock)
        </Button>
      </form>
    </aside>
  );
}
