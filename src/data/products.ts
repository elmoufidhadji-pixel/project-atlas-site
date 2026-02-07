import type { Product } from "@/lib/types";

export const PRODUCTS: Product[] = [
  {
    id: "atlas-classic",
    slug: "classic",
    handle: "atlas-classic",
    name: "Atlas Classic",
    tagline: "Le traceur polyvalent pour la vie de tous les jours.",
    price: { amount: 89, currency: "EUR" },
    subscription_required: true,
    subscription_plans: [
      {
        plan: "monthly",
        label: "Mensuel",
        duration_months: 1,
        price_total: { amount: 6, currency: "EUR" },
        price_monthly_equivalent: { amount: 6, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "annual",
        label: "Annuel",
        duration_months: 12,
        price_total: { amount: 60, currency: "EUR" },
        price_monthly_equivalent: { amount: 5, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "triannual",
        label: "3 ans",
        duration_months: 36,
        price_total: { amount: 150, currency: "EUR" },
        price_monthly_equivalent: { amount: 4, currency: "EUR" },
        included_with_device: false,
      },
    ],
    battery_range: {
      typical_days: [10, 22],
      notes: "Mesuré avec 1 position toutes les 15 min, mode éco activé.",
    },
    network_type: "LTE-M / NB-IoT (multi-opérateurs) + fallback régional",
    countries_supported: {
      activation_countries: ["France", "Belgique", "Allemagne", "Espagne", "Italie"],
      roaming_countries: ["France", "UE", "Royaume-Uni", "Suisse", "États-Unis", "Canada"],
      notes:
        "Activation requise dans un pays supporté. L’itinérance dépend de la couverture locale et du mode réseau.",
    },
    size: { mm: { w: 42, h: 42, d: 16 }, weight_g: 38 },
    use_cases: ["city-parking", "family-share", "asset-storage", "rental"],
    images: [
      {
        src: "/images/products/atlas-classic.png",
        alt: "Atlas Classic, traceur GPS polyvalent",
        width: 1200,
        height: 900,
      },
    ],
    highlights: [
      "Boîtier compact avec fixation adhésive incluse",
      "Mode éco + alertes intelligentes (mouvement, zone)",
      "Historique clair et partage d’accès en 2 clics",
    ],
    limitations: [
      "Nécessite une activation initiale dans un pays supporté",
      "Autonomie variable selon la fréquence de localisation",
      "La précision est dépendante des conditions radio (urbain/parking)",
    ],
  },
  {
    id: "atlas-pro",
    slug: "pro",
    handle: "atlas-pro",
    name: "Atlas Pro",
    tagline: "Pour les pros: reporting, zones et suivi multi-actifs.",
    price: { amount: 149, currency: "EUR" },
    subscription_required: true,
    subscription_plans: [
      {
        plan: "monthly",
        label: "Mensuel",
        duration_months: 1,
        price_total: { amount: 9, currency: "EUR" },
        price_monthly_equivalent: { amount: 9, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "annual",
        label: "Annuel",
        duration_months: 12,
        price_total: { amount: 84, currency: "EUR" },
        price_monthly_equivalent: { amount: 7, currency: "EUR" },
        included_with_device: true,
      },
      {
        plan: "triannual",
        label: "3 ans",
        duration_months: 36,
        price_total: { amount: 204, currency: "EUR" },
        price_monthly_equivalent: { amount: 6, currency: "EUR" },
        included_with_device: false,
      },
    ],
    battery_range: {
      typical_days: [14, 35],
      notes: "Mesuré en itinéraire mixte, rapport hebdo activé.",
    },
    network_type: "LTE-M / NB-IoT (multi-opérateurs) + logs de connectivité",
    countries_supported: {
      activation_countries: ["France", "Belgique", "Allemagne", "Pays-Bas", "Irlande"],
      roaming_countries: ["France", "UE", "Royaume-Uni", "Suisse", "États-Unis", "Australie"],
      notes:
        "Pensé pour les équipes: le roaming couvre la plupart des zones urbaines; les zones rurales peuvent varier.",
    },
    size: { mm: { w: 48, h: 48, d: 18 }, weight_g: 52 },
    use_cases: ["fleet-pro", "delivery-windows", "asset-storage", "rental"],
    images: [
      {
        src: "/images/products/atlas-pro.png",
        alt: "Atlas Pro, traceur GPS orienté professionnel",
        width: 1200,
        height: 900,
      },
    ],
    highlights: [
      "Tableau de bord multi-appareils + export de rapports",
      "Zones intelligentes: entrée/sortie + horaires",
      "Mode “anti-bruit” pour éviter les fausses alertes",
    ],
    limitations: [
      "Certaines fonctions avancées nécessitent le plan Annuel ou 3 ans",
      "La couverture internationale dépend des réseaux partenaires",
      "Pas de localisation en intérieur garantie (dépend du signal)",
    ],
  },
  {
    id: "atlas-mini",
    slug: "mini",
    handle: "atlas-mini",
    name: "Atlas Mini",
    tagline: "Ultra discret. Parfait pour un objet ou un petit sac.",
    price: { amount: 69, currency: "EUR" },
    subscription_required: true,
    subscription_plans: [
      {
        plan: "monthly",
        label: "Mensuel",
        duration_months: 1,
        price_total: { amount: 5, currency: "EUR" },
        price_monthly_equivalent: { amount: 5, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "annual",
        label: "Annuel",
        duration_months: 12,
        price_total: { amount: 54, currency: "EUR" },
        price_monthly_equivalent: { amount: 4, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "triannual",
        label: "3 ans",
        duration_months: 36,
        price_total: { amount: 132, currency: "EUR" },
        price_monthly_equivalent: { amount: 4, currency: "EUR" },
        included_with_device: false,
      },
    ],
    battery_range: {
      typical_days: [6, 14],
      notes: "Optimisé pour la discrétion: antenne plus petite, autonomie plus courte.",
    },
    network_type: "LTE-M / NB-IoT (optimisé faible conso)",
    countries_supported: {
      activation_countries: ["France", "Belgique", "Luxembourg", "Espagne", "Italie"],
      roaming_countries: ["France", "UE", "Royaume-Uni", "Suisse"],
      notes: "Idéal en Europe. Pour les longs voyages hors zone, privilégiez Atlas Pro.",
    },
    size: { mm: { w: 34, h: 34, d: 12 }, weight_g: 22 },
    use_cases: ["family-share", "rental", "asset-storage", "city-parking"],
    images: [
      {
        src: "/images/products/atlas-mini.png",
        alt: "Atlas Mini, traceur GPS discret",
        width: 1200,
        height: 900,
      },
    ],
    highlights: ["Format mini", "Alertes simples et efficaces", "Installation en quelques minutes"],
    limitations: [
      "Moins adapté aux usages intensifs (trajets très fréquents)",
      "Zone de roaming plus courte que les modèles Pro",
      "Autonomie sensible à la température",
    ],
  },
  {
    id: "atlas-bike",
    slug: "bike",
    handle: "atlas-bike",
    name: "Atlas Bike",
    tagline: "Pensé pour le vélo: discret, robuste, et simple à retrouver.",
    price: { amount: 99, currency: "EUR" },
    subscription_required: true,
    subscription_plans: [
      {
        plan: "monthly",
        label: "Mensuel",
        duration_months: 1,
        price_total: { amount: 6, currency: "EUR" },
        price_monthly_equivalent: { amount: 6, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "annual",
        label: "Annuel",
        duration_months: 12,
        price_total: { amount: 66, currency: "EUR" },
        price_monthly_equivalent: { amount: 6, currency: "EUR" },
        included_with_device: true,
      },
      {
        plan: "triannual",
        label: "3 ans",
        duration_months: 36,
        price_total: { amount: 156, currency: "EUR" },
        price_monthly_equivalent: { amount: 4, currency: "EUR" },
        included_with_device: false,
      },
    ],
    battery_range: {
      typical_days: [12, 28],
      notes: "Mode “stationnement” + boost automatique si mouvement suspect.",
    },
    network_type: "LTE-M / NB-IoT + mode alerte mouvement",
    countries_supported: {
      activation_countries: ["France", "Belgique", "Allemagne", "Espagne", "Portugal"],
      roaming_countries: ["France", "UE", "Royaume-Uni", "Suisse"],
      notes: "Couverture majoritairement urbaine. Pour l’itinérance hors Europe, voir Atlas Pro.",
    },
    size: { mm: { w: 46, h: 46, d: 15 }, weight_g: 44 },
    use_cases: ["bike-commute", "weekend-offgrid", "city-parking", "family-share"],
    images: [
      {
        src: "/images/products/atlas-bike.png",
        alt: "Atlas Bike, traceur GPS pour vélo",
        width: 1200,
        height: 900,
      },
    ],
    highlights: [
      "Déclenchement auto sur mouvement",
      "Profil vélo (trajets + stationnement)",
      "Boîtier résistant aux éclaboussures",
    ],
    limitations: [
      "Ne remplace pas un antivol physique",
      "Les alertes peuvent être moins fiables en parking souterrain",
      "Autonomie plus courte en mode alerte permanente",
    ],
  },
  {
    id: "atlas-biotracker",
    slug: "biotracker",
    handle: "atlas-biotracker",
    name: "Atlas Biotracker",
    tagline: "Le biotracker animal: mouvement, repos, et zones sûres.",
    price: { amount: 129, currency: "EUR" },
    subscription_required: true,
    subscription_plans: [
      {
        plan: "monthly",
        label: "Mensuel",
        duration_months: 1,
        price_total: { amount: 8, currency: "EUR" },
        price_monthly_equivalent: { amount: 8, currency: "EUR" },
        included_with_device: false,
      },
      {
        plan: "annual",
        label: "Annuel",
        duration_months: 12,
        price_total: { amount: 78, currency: "EUR" },
        price_monthly_equivalent: { amount: 7, currency: "EUR" },
        included_with_device: true,
      },
      {
        plan: "triannual",
        label: "3 ans",
        duration_months: 36,
        price_total: { amount: 186, currency: "EUR" },
        price_monthly_equivalent: { amount: 5, currency: "EUR" },
        included_with_device: false,
      },
    ],
    battery_range: {
      typical_days: [7, 18],
      notes: "Fréquence adaptative selon activité. Mode repos la nuit.",
    },
    network_type: "LTE-M / NB-IoT + mode activité",
    countries_supported: {
      activation_countries: ["France", "Belgique", "Allemagne", "Espagne", "Suède"],
      roaming_countries: ["France", "UE", "Royaume-Uni", "Suisse", "Norvège"],
      notes:
        "Pensé pour un usage régional. Pour un tour du monde, contactez le support (prototype).",
    },
    size: { mm: { w: 40, h: 32, d: 14 }, weight_g: 30 },
    use_cases: ["animal-guardian", "weekend-offgrid", "family-share"],
    images: [
      {
        src: "/images/products/atlas-biotracker.png",
        alt: "Atlas Biotracker, biotracker animal",
        width: 1200,
        height: 900,
      },
    ],
    highlights: [
      "Zones sûres + alerte sortie",
      "Journal d’activité (mouvement, repos, intensité)",
      "Mode “balade” pour un suivi plus fin",
    ],
    limitations: [
      "Le journal d’activité est indicatif (prototype)",
      "Ne convient pas aux animaux très petits",
      "Une couverture réseau est nécessaire pour les mises à jour",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getProductByHandle(handle: string) {
  return PRODUCTS.find((p) => p.handle === handle) ?? null;
}
