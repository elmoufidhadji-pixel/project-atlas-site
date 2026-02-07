import type { MetadataRoute } from "next";

import { PRODUCTS } from "@/data/products";
import { SUPPORT_ARTICLES } from "@/data/supportArticles";
import { USE_CASES } from "@/data/useCases";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "/",
    "/trackers",
    "/compare",
    "/quiz",
    "/shop",
    "/cart",
    "/checkout",
    "/support",
    "/support/diagnostic",
    "/account/login",
    "/legal/privacy",
    "/legal/terms",
    "/legal/returns",
  ];

  const dynamicRoutes = [
    ...PRODUCTS.map((p) => `/trackers/${p.slug}`),
    ...PRODUCTS.map((p) => `/shop/${p.handle}`),
    ...SUPPORT_ARTICLES.map((a) => `/support/${a.slug}`),
    ...USE_CASES.map((u) => `/use-cases/${u.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.6,
  }));
}
