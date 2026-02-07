import Link from "next/link";

const FOOTER_LINKS = [
  {
    title: "Explorer",
    links: [
      { href: "/trackers", label: "Trackers" },
      { href: "/shop", label: "Boutique" },
      { href: "/compare", label: "Comparer" },
      { href: "/quiz", label: "Quiz" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/support", label: "Centre d’aide" },
      { href: "/support/diagnostic", label: "Diagnostic guidé" },
      { href: "/account/support", label: "Tickets" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/legal/terms", label: "Conditions" },
      { href: "/legal/privacy", label: "Confidentialité" },
      { href: "/legal/returns", label: "Retours" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-8 rounded-md bg-linear-to-br from-indigo-500 via-cyan-400 to-emerald-400 shadow-sm"
            />
            <span className="text-sm font-semibold tracking-tight">Atlas</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Prototype e-commerce 100% original pour trackers GPS et biotracker animal. Données et
            checkout sont simulés.
          </p>
        </div>

        {FOOTER_LINKS.map((group) => (
          <div key={group.title} className="space-y-3">
            <p className="text-sm font-semibold">{group.title}</p>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="text-muted-foreground mx-auto max-w-6xl px-4 pb-10 text-xs">
        <p>© {new Date().getFullYear()} Atlas. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
