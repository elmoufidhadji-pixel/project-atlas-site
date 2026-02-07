"use client";

import * as React from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Branch = "activation" | "location" | "battery" | "alerts" | "account";

type Step =
  | { kind: "start" }
  | { kind: "pick"; branch?: Branch }
  | { kind: "question"; branch: Branch; q: number }
  | { kind: "result"; branch: Branch; outcome: string };

const BRANCHES: Array<{ id: Branch; title: string; hint: string }> = [
  { id: "activation", title: "Activation / pays", hint: "SIM, pays d’activation, itinérance" },
  { id: "location", title: "Localisation / réseau", hint: "Pas d’updates, précision, couverture" },
  { id: "battery", title: "Batterie", hint: "Autonomie faible, recharges, mode éco" },
  { id: "alerts", title: "Alertes / zones", hint: "Zones, horaires, fausses alertes" },
  { id: "account", title: "Compte / facture", hint: "Email, factures, abonnement (mock)" },
];

const PLAYBOOK: Record<
  Branch,
  Array<{
    title: string;
    options: Array<{ value: string; label: string; next: string }>;
  }>
> = {
  activation: [
    {
      title: "Où se trouve l’appareil au moment de l’activation ?",
      options: [
        { value: "in", label: "Dans un pays d’activation", next: "ok" },
        { value: "out", label: "Hors pays d’activation", next: "activate-country" },
      ],
    },
  ],
  location: [
    {
      title: "Le problème arrive surtout…",
      options: [
        { value: "indoor", label: "En intérieur / parking", next: "indoor" },
        { value: "everywhere", label: "Partout", next: "steps" },
      ],
    },
  ],
  battery: [
    {
      title: "Votre usage ressemble plutôt à…",
      options: [
        { value: "often", label: "Positions fréquentes", next: "battery-optimiser" },
        { value: "sometimes", label: "Alertes + checks", next: "battery-optimiser" },
      ],
    },
  ],
  alerts: [
    {
      title: "Votre souci principal ?",
      options: [
        { value: "false", label: "Fausses alertes", next: "alertes-zones" },
        { value: "missing", label: "Alerte manquante", next: "alertes-zones" },
      ],
    },
  ],
  account: [
    {
      title: "Que voulez-vous faire ?",
      options: [
        { value: "invoice", label: "Télécharger une facture", next: "account-orders" },
        { value: "sub", label: "Gérer l’abonnement", next: "abonnement-plans" },
      ],
    },
  ],
};

function recommendations(branch: Branch, outcome: string) {
  switch (outcome) {
    case "activate-country":
      return {
        title: "Activation hors zone",
        steps: [
          "Vérifiez la liste des pays d’activation du modèle.",
          "Testez l’activation dans un pays supporté, puis réessayez en itinérance.",
          "Si vous êtes en déplacement long, privilégiez un modèle Pro (prototype).",
        ],
        links: [
          { href: "/support/activer-pays", label: "Pays d’activation vs itinérance" },
          { href: "/support/abonnement-plans", label: "Comprendre les plans" },
        ],
      };
    case "indoor":
      return {
        title: "Localisation en intérieur",
        steps: [
          "Testez une position à l’extérieur pour comparer.",
          "Évitez les zones très enclavées (parking, structures métalliques).",
          "Réduisez la fréquence de localisation pour stabiliser.",
        ],
        links: [
          { href: "/support/depannage-loc", label: "Dépanner une localisation imprécise" },
          { href: "/support/autonomie-optimiser", label: "Optimiser l’autonomie" },
        ],
      };
    case "battery-optimiser":
      return {
        title: "Autonomie",
        steps: [
          "Réduisez la fréquence des positions (surtout en mode trajets).",
          "Activez le mode éco quand l’actif est stationné.",
          "Vérifiez la température et la qualité réseau (impact conso).",
        ],
        links: [
          { href: "/support/autonomie-optimiser", label: "Optimiser l’autonomie" },
          { href: "/support/faq-tech", label: "FAQ technique" },
        ],
      };
    case "alertes-zones":
      return {
        title: "Alertes & zones",
        steps: [
          "Commencez par une zone simple (1 lieu) pour valider le comportement.",
          "Ajoutez ensuite des horaires pour réduire le bruit.",
          "Élargissez légèrement la zone en cas de fausses sorties.",
        ],
        links: [{ href: "/support/alertes-zones", label: "Configurer des alertes et des zones" }],
      };
    case "account-orders":
      return {
        title: "Factures & commandes",
        steps: [
          "Ouvrez votre espace compte (mock).",
          "Accédez à Commandes pour télécharger une facture.",
          "Si un lien manque, ouvrez un ticket support (mock).",
        ],
        links: [
          { href: "/account/orders", label: "Mes commandes" },
          { href: "/account/support", label: "Mes tickets" },
        ],
      };
    default:
      return {
        title: "Étapes de base",
        steps: [
          "Redémarrez l’appareil et vérifiez la charge.",
          "Testez à l’extérieur pour éliminer un biais d’intérieur.",
          "Si le problème persiste, ouvrez un ticket (mock).",
        ],
        links: [
          { href: "/support/depannage-loc", label: "Dépannage localisation" },
          { href: "/account/support", label: "Ouvrir un ticket" },
        ],
      };
  }
}

export function DiagnosticWizard() {
  const [step, setStep] = React.useState<Step>({ kind: "pick" });

  if (step.kind === "pick") {
    return (
      <Card>
        <CardHeader className="space-y-2">
          <CardTitle className="text-xl">Choisissez un diagnostic</CardTitle>
          <p className="text-muted-foreground text-sm">
            Un arbre décisionnel simple (mock) qui renvoie vers les bons articles support.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {BRANCHES.map((b) => (
              <Button
                key={b.id}
                variant="outline"
                className="h-auto justify-start py-3 text-left whitespace-normal"
                onClick={() => setStep({ kind: "question", branch: b.id, q: 0 })}
              >
                <span className="space-y-1">
                  <span className="block text-sm font-semibold">{b.title}</span>
                  <span className="text-muted-foreground block text-xs">{b.hint}</span>
                </span>
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2 pt-2">
            <Button asChild variant="ghost">
              <Link href="/support">Retour support</Link>
            </Button>
            <Badge variant="secondary">Mock</Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (step.kind === "question") {
    const q = PLAYBOOK[step.branch][step.q];
    return (
      <Card>
        <CardHeader className="space-y-2">
          <CardTitle className="text-xl">{q.title}</CardTitle>
          <p className="text-muted-foreground text-sm">Répondez pour obtenir un plan d’action.</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt) => (
              <Button
                key={opt.value}
                onClick={() => setStep({ kind: "result", branch: step.branch, outcome: opt.next })}
              >
                {opt.label}
              </Button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep({ kind: "pick" })}>
              Revenir au choix
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (step.kind === "result") {
    const r = recommendations(step.branch, step.outcome);
    return (
      <Card>
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-xl">{r.title}</CardTitle>
            <Badge variant="secondary">Mock</Badge>
          </div>
          <p className="text-muted-foreground text-sm">Plan d’action suggéré.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ol className="text-muted-foreground list-decimal space-y-2 pl-6 text-sm">
            {r.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <div className="flex flex-wrap gap-2">
            {r.links.map((l) => (
              <Button key={l.href} asChild variant="outline">
                <Link href={l.href}>{l.label}</Link>
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap justify-between gap-2">
            <Button variant="ghost" onClick={() => setStep({ kind: "pick" })}>
              Recommencer
            </Button>
            <Button asChild>
              <Link href="/account/support">Ouvrir un ticket</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}
