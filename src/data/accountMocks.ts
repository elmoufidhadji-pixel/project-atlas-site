import type { Device, Order, Subscription, Ticket } from "@/lib/types";

export const ACCOUNT_SUBSCRIPTIONS: Subscription[] = [
  {
    plan: "annual",
    renewal_date: "2026-11-12",
    status: "active",
  },
  {
    plan: "monthly",
    renewal_date: "2026-03-02",
    status: "paused",
  },
];

export const ACCOUNT_DEVICES: Device[] = [
  {
    id: "dev_01",
    nickname: "Voiture (quotidien)",
    model: "Atlas Classic",
    last_seen: "2026-02-07T18:22:00Z",
    battery: 62,
    status: "online",
  },
  {
    id: "dev_02",
    nickname: "Vélo ville",
    model: "Atlas Bike",
    last_seen: "2026-02-06T21:13:00Z",
    battery: 41,
    status: "online",
  },
  {
    id: "dev_03",
    nickname: "Sac weekend",
    model: "Atlas Mini",
    last_seen: "2026-01-28T10:01:00Z",
    battery: 18,
    status: "low_battery",
  },
  {
    id: "dev_04",
    nickname: "Fourgon",
    model: "Atlas Pro",
    last_seen: "2026-02-04T09:55:00Z",
    battery: 77,
    status: "online",
  },
  {
    id: "dev_05",
    nickname: "Biotracker (chien)",
    model: "Atlas Biotracker",
    last_seen: "2026-02-03T07:42:00Z",
    battery: 33,
    status: "offline",
  },
];

export const ACCOUNT_TICKETS: Ticket[] = [
  {
    id: "TCK-1042",
    subject: "Activation: message “pays non supporté”",
    status: "open",
    last_update: "2026-02-07T12:10:00Z",
  },
  {
    id: "TCK-1033",
    subject: "Autonomie: chute rapide après un week-end",
    status: "in_progress",
    last_update: "2026-02-06T16:08:00Z",
  },
  {
    id: "TCK-1027",
    subject: "Partage: retirer un accès",
    status: "resolved",
    last_update: "2026-02-01T08:30:00Z",
  },
  {
    id: "TCK-1019",
    subject: "Biotracker: zones sûres et fausses alertes",
    status: "waiting_on_customer",
    last_update: "2026-01-29T19:20:00Z",
  },
  {
    id: "TCK-1012",
    subject: "Facture: téléchargement",
    status: "resolved",
    last_update: "2026-01-22T11:44:00Z",
  },
  {
    id: "TCK-1008",
    subject: "Pro: exporter un rapport",
    status: "resolved",
    last_update: "2026-01-18T09:12:00Z",
  },
  {
    id: "TCK-1005",
    subject: "Mini: localisation lente en intérieur",
    status: "resolved",
    last_update: "2026-01-14T15:05:00Z",
  },
  {
    id: "TCK-1001",
    subject: "Bike: mode stationnement",
    status: "resolved",
    last_update: "2026-01-10T07:55:00Z",
  },
  {
    id: "TCK-0997",
    subject: "Compte: changer d’email",
    status: "resolved",
    last_update: "2025-12-28T13:37:00Z",
  },
  {
    id: "TCK-0991",
    subject: "Paiement: méthode non disponible",
    status: "resolved",
    last_update: "2025-12-10T18:02:00Z",
  },
];

export const ACCOUNT_ORDERS: Order[] = [
  {
    id: "ORD-ATLAS-1208",
    date: "2026-01-12",
    items: [
      {
        product_id: "atlas-pro",
        name: "Atlas Pro",
        qty: 1,
        unit_price: { amount: 149, currency: "EUR" },
      },
    ],
    total: { amount: 149, currency: "EUR" },
    tracking_number: "ATLS-FR-8H4K2-1208",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1208.pdf",
  },
  {
    id: "ORD-ATLAS-1199",
    date: "2025-12-19",
    items: [
      {
        product_id: "atlas-bike",
        name: "Atlas Bike",
        qty: 1,
        unit_price: { amount: 99, currency: "EUR" },
      },
      {
        product_id: "atlas-mini",
        name: "Atlas Mini",
        qty: 1,
        unit_price: { amount: 69, currency: "EUR" },
      },
    ],
    total: { amount: 168, currency: "EUR" },
    tracking_number: "ATLS-FR-2P9J6-1199",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1199.pdf",
  },
  {
    id: "ORD-ATLAS-1186",
    date: "2025-11-02",
    items: [
      {
        product_id: "atlas-classic",
        name: "Atlas Classic",
        qty: 2,
        unit_price: { amount: 89, currency: "EUR" },
      },
    ],
    total: { amount: 178, currency: "EUR" },
    tracking_number: "ATLS-FR-7D1Q0-1186",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1186.pdf",
  },
  {
    id: "ORD-ATLAS-1172",
    date: "2025-10-08",
    items: [
      {
        product_id: "atlas-biotracker",
        name: "Atlas Biotracker",
        qty: 1,
        unit_price: { amount: 129, currency: "EUR" },
      },
    ],
    total: { amount: 129, currency: "EUR" },
    tracking_number: "ATLS-FR-6K0M3-1172",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1172.pdf",
  },
  {
    id: "ORD-ATLAS-1161",
    date: "2025-09-20",
    items: [
      {
        product_id: "atlas-mini",
        name: "Atlas Mini",
        qty: 1,
        unit_price: { amount: 69, currency: "EUR" },
      },
    ],
    total: { amount: 69, currency: "EUR" },
    tracking_number: "ATLS-FR-0Z9L1-1161",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1161.pdf",
  },
  {
    id: "ORD-ATLAS-1150",
    date: "2025-08-28",
    items: [
      {
        product_id: "atlas-classic",
        name: "Atlas Classic",
        qty: 1,
        unit_price: { amount: 89, currency: "EUR" },
      },
    ],
    total: { amount: 89, currency: "EUR" },
    tracking_number: "ATLS-FR-4F8S2-1150",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1150.pdf",
  },
  {
    id: "ORD-ATLAS-1138",
    date: "2025-07-14",
    items: [
      {
        product_id: "atlas-bike",
        name: "Atlas Bike",
        qty: 1,
        unit_price: { amount: 99, currency: "EUR" },
      },
    ],
    total: { amount: 99, currency: "EUR" },
    tracking_number: "ATLS-FR-9Q2R7-1138",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1138.pdf",
  },
  {
    id: "ORD-ATLAS-1120",
    date: "2025-06-01",
    items: [
      {
        product_id: "atlas-classic",
        name: "Atlas Classic",
        qty: 1,
        unit_price: { amount: 89, currency: "EUR" },
      },
    ],
    total: { amount: 89, currency: "EUR" },
    tracking_number: "ATLS-FR-3H1T9-1120",
    invoice_pdf_url: "/mock/invoices/ORD-ATLAS-1120.pdf",
  },
];
