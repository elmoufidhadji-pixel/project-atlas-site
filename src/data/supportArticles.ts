import type { SupportArticle } from "@/lib/types";

export const SUPPORT_ARTICLES: SupportArticle[] = [
  {
    slug: "installer-en-5-min",
    title: "Installer un Atlas en 5 minutes",
    category: "Installation",
    summary: "Une méthode simple: préparer, activer, fixer, vérifier.",
    body_mdx_path: "src/content/support/installer-en-5-min.mdx",
  },
  {
    slug: "activer-pays",
    title: "Pays d’activation vs itinérance",
    category: "Connectivité",
    summary: "Comprendre la différence pour éviter les surprises en voyage.",
    body_mdx_path: "src/content/support/activer-pays.mdx",
  },
  {
    slug: "autonomie-optimiser",
    title: "Optimiser l’autonomie",
    category: "Batterie",
    summary: "Les réglages qui comptent vraiment et les pièges courants.",
    body_mdx_path: "src/content/support/autonomie-optimiser.mdx",
  },
  {
    slug: "alertes-zones",
    title: "Configurer des alertes et des zones",
    category: "Fonctionnalités",
    summary: "Zones, horaires, et alertes raisonnables sans bruit.",
    body_mdx_path: "src/content/support/alertes-zones.mdx",
  },
  {
    slug: "abonnement-plans",
    title: "Comprendre les plans d’abonnement",
    category: "Abonnement",
    summary: "Mensuel, annuel, 3 ans: comment choisir, et ce qui est inclus.",
    body_mdx_path: "src/content/support/abonnement-plans.mdx",
  },
  {
    slug: "depannage-loc",
    title: "Dépanner une localisation imprécise",
    category: "Dépannage",
    summary: "Étapes de base avant d’ouvrir un ticket support.",
    body_mdx_path: "src/content/support/depannage-loc.mdx",
  },
  {
    slug: "changer-appareil",
    title: "Remplacer un appareil (migration)",
    category: "Compte",
    summary: "Transférer un abonnement et conserver vos zones (mock).",
    body_mdx_path: "src/content/support/changer-appareil.mdx",
  },
  {
    slug: "biotracker-conseils",
    title: "Biotracker: bonnes pratiques",
    category: "Animaux",
    summary: "Confort, taille, et routines: configurer sans gêner l’animal.",
    body_mdx_path: "src/content/support/biotracker-conseils.mdx",
  },
  {
    slug: "securite-partage",
    title: "Partage et sécurité",
    category: "Sécurité",
    summary: "Gérer les accès, révoquer, et éviter les mauvaises surprises.",
    body_mdx_path: "src/content/support/securite-partage.mdx",
  },
  {
    slug: "faq-tech",
    title: "FAQ technique",
    category: "Dépannage",
    summary: "Questions rapides sur réseau, batterie, et scénarios courants.",
    body_mdx_path: "src/content/support/faq-tech.mdx",
  },
];

export function getSupportArticleBySlug(slug: string) {
  return SUPPORT_ARTICLES.find((a) => a.slug === slug) ?? null;
}
