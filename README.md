# Project Atlas Site

Prototype e-commerce “prod-ready” **100% original** pour **traceurs GPS** et **biotracker animal**.

- Stack: Next.js (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui
- Données mock réalistes (produits, use cases, FAQ, support, commandes, appareils, tickets)
- MDX local (support + use cases)
- SEO: metadata, JSON-LD (Product/FAQ/Breadcrumb), sitemap.xml, robots.txt
- Tests: Playwright smoke

## Commandes

```bash
npm install
npm run dev
```

Autres commandes utiles:

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Optionnel (recommandé pour les tests E2E sur une machine neuve):

```bash
npx playwright install
```

## Variables d’environnement

- `NEXT_PUBLIC_SITE_URL` (optionnel): URL canonique pour sitemap + metadata. Par défaut: `http://localhost:3000`.
- `SHOPIFY_STORE_DOMAIN` (optionnel): ex `testjpeg.myshopify.com` (active l'integration Shopify Storefront API)
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN` (optionnel): token Storefront API (ne jamais commit)
- `SHOPIFY_STOREFRONT_API_VERSION` (optionnel): par defaut `2024-10`

Si `SHOPIFY_*` n'est pas configure, `/shop`, `/cart`, `/checkout` affichent un message de configuration.
Apres avoir modifie `.env.local`, relance `npm run dev`.

## Routes (MVP+)

- `/`
- `/trackers`
- `/trackers/[slug]`
- `/shop`
- `/shop/[handle]`
- `/cart`
- `/checkout`
- `/compare`
- `/quiz`
- `/use-cases/[slug]`
- `/support`
- `/support/[article]`
- `/support/diagnostic`
- `/account/login`
- `/account`
- `/account/orders`
- `/account/billing`
- `/account/subscriptions`
- `/account/devices`
- `/account/support`
- `/legal/privacy`
- `/legal/terms`
- `/legal/returns`
- `/sitemap.xml`
- `/robots.txt`

## Arborescence (extrait)

```text
src/
  app/
    account/...
    cart/page.tsx
    checkout/page.tsx
    compare/page.tsx
    legal/...
    quiz/page.tsx
    robots.ts
    shop/...
    sitemap.ts
    support/...
    trackers/...
    use-cases/...
  components/
    account-nav.tsx
    add-to-cart.tsx
    add-to-cart-shopify.tsx
    diagnostic-wizard.tsx
    json-ld.tsx
    product-card.tsx
    product-compare-table.tsx
    shopify-product-card.tsx
    quiz-wizard.tsx
    site-header.tsx
    site-footer.tsx
    support-search.tsx
    ui/ (shadcn)
  content/
    support/*.mdx
    use-cases/*.mdx
  data/
    products.ts
    useCases.ts
    faq.ts
    supportArticles.ts
    accountMocks.ts
  lib/
    auth.ts
    cart-store.ts
    mdx.ts
    pricing.ts
    seo.ts
    shopify/...
    types.ts
    utils.ts
```

## Checklist validation

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] Vérifier a11y: focus visible, labels, navigation clavier
- [ ] Vérifier SEO: metadata + JSON-LD sur PDP, sitemap/robots accessibles

## Changelog (résumé)

- Init Next.js + tooling (Prettier, strict TS)
- Design system shadcn/ui + header/footer + dark mode system
- Données mock + types TS
- Home + listing trackers + images placeholder originales
- Compare + quiz
- Shop + cart + checkout mock (zustand)
- Shopify Storefront API (catalogue + cart + checkout redirect) quand `SHOPIFY_*` est configure
- Support + diagnostic + articles MDX
- Account portal MVP (auth mock via cookie)
- SEO + sitemap/robots + Playwright smoke
