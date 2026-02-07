export const FAQ_ITEMS: Array<{ question: string; answer: string }> = [
  {
    question: "Quelle est la différence entre /trackers et /shop ?",
    answer:
      "“Trackers” présente les modèles et les usages. “Shop” simule l’achat (panier / checkout) avec des données mock.",
  },
  {
    question: "L’abonnement est-il obligatoire ?",
    answer:
      "Oui pour ce prototype: il active la connectivité et les alertes. Certains modèles incluent une période selon le plan.",
  },
  {
    question: "Combien de temps dure la batterie ?",
    answer:
      "L’autonomie dépend surtout de la fréquence de localisation, de la couverture et de la température. Chaque modèle affiche une plage indicative.",
  },
  {
    question: "Fonctionne-t-il à l’international ?",
    answer:
      "Il existe une liste de pays d’activation et une zone d’itinérance. Pour un usage hors zone, privilégiez un modèle Pro (prototype).",
  },
  {
    question: "Quelle précision puis-je attendre ?",
    answer:
      "La précision varie selon l’environnement (urbain, intérieur, parking, relief). Le produit vise des usages “retrouver / suivre” plutôt qu’un guidage au mètre.",
  },
  {
    question: "Puis-je partager l’accès avec quelqu’un ?",
    answer:
      "Oui, le partage est pensé pour être simple: vous accordez un accès et vous pouvez le révoquer à tout moment (mock).",
  },
  {
    question: "Est-ce que ça remplace un antivol ?",
    answer:
      "Non. Un traceur aide à retrouver et à être alerté, mais il ne remplace pas une protection physique.",
  },
  {
    question: "Comment se passe l’installation ?",
    answer:
      "Le prototype présente une installation en 3 étapes: charge, activation, fixation. Les détails se trouvent dans les articles support.",
  },
  {
    question: "Que signifie “pays d’activation” ?",
    answer:
      "C’est le pays où la carte eSIM / SIM est initialisée. Ensuite, l’appareil peut généralement fonctionner dans la zone d’itinérance indiquée.",
  },
  {
    question: "Puis-je annuler mon abonnement ?",
    answer:
      "Oui. Les pages Compte simulent une mise en pause ou une annulation. Dans une version réelle, cela serait géré via votre moyen de paiement.",
  },
  {
    question: "Et si je n’ai pas de réseau ?",
    answer:
      "Sans réseau, les mises à jour en temps réel ne sont pas possibles. Certains événements peuvent être enregistrés puis synchronisés plus tard (prototype).",
  },
  {
    question: "Les données sont-elles réelles ?",
    answer:
      "Non. Ce site est un prototype “prod-ready” avec des données mock pour illustrer l’UX, l’architecture et le SEO.",
  },
];
