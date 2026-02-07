import type { UseCase } from "@/lib/types";

export const USE_CASES: UseCase[] = [
  {
    slug: "city-parking",
    title: "Parking urbain",
    summary:
      "Recevez une alerte si votre véhicule bouge quand il est censé dormir. Parfait pour les quartiers denses.",
    recommended_products: ["classic", "mini"],
    body_mdx_path: "src/content/use-cases/city-parking.mdx",
  },
  {
    slug: "bike-commute",
    title: "Vélo au quotidien",
    summary:
      "Un mode stationnement qui s’active automatiquement, avec un boost en cas de mouvement suspect.",
    recommended_products: ["bike", "mini"],
    body_mdx_path: "src/content/use-cases/bike-commute.mdx",
  },
  {
    slug: "family-share",
    title: "Partage familial",
    summary:
      "Partagez l’accès à un appareil pour simplifier les trajets, les rendez-vous et les véhicules partagés.",
    recommended_products: ["classic", "mini", "biotracker"],
    body_mdx_path: "src/content/use-cases/family-share.mdx",
  },
  {
    slug: "fleet-pro",
    title: "Gestion pro",
    summary:
      "Suivi multi-actifs, zones horaires, exports et vues “terrain” pour une équipe en mouvement.",
    recommended_products: ["pro"],
    body_mdx_path: "src/content/use-cases/fleet-pro.mdx",
  },
  {
    slug: "animal-guardian",
    title: "Animaux & biotracker",
    summary:
      "Zones sûres, balades et activité: un outil pour suivre sans stress et comprendre les routines.",
    recommended_products: ["biotracker"],
    body_mdx_path: "src/content/use-cases/animal-guardian.mdx",
  },
  {
    slug: "weekend-offgrid",
    title: "Week-end dehors",
    summary:
      "Optimisez la conso et gardez une trace utile quand la couverture devient irrégulière.",
    recommended_products: ["pro", "bike"],
    body_mdx_path: "src/content/use-cases/weekend-offgrid.mdx",
  },
  {
    slug: "rental",
    title: "Location courte durée",
    summary:
      "Simplifiez la remise des clés, les alertes de zone, et la visibilité sur les actifs en rotation.",
    recommended_products: ["classic", "pro", "mini"],
    body_mdx_path: "src/content/use-cases/rental.mdx",
  },
  {
    slug: "delivery-windows",
    title: "Tournées & fenêtres",
    summary:
      "Idéal pour les petites équipes: suivez la tournée, limitez les points et obtenez un historique clair.",
    recommended_products: ["pro"],
    body_mdx_path: "src/content/use-cases/delivery-windows.mdx",
  },
  {
    slug: "asset-storage",
    title: "Stocks & actifs",
    summary:
      "Surveillez un conteneur, un coffre, un outil ou un matériel partagé avec une config simple et fiable.",
    recommended_products: ["classic", "pro", "mini"],
    body_mdx_path: "src/content/use-cases/asset-storage.mdx",
  },
  {
    slug: "elder-safety",
    title: "Sérénité au quotidien",
    summary:
      "Une approche “zéro panique”: des zones, des alertes raisonnables et des partages clairs.",
    recommended_products: ["classic", "mini"],
    body_mdx_path: "src/content/use-cases/elder-safety.mdx",
  },
];

export function getUseCaseBySlug(slug: string) {
  return USE_CASES.find((u) => u.slug === slug) ?? null;
}
