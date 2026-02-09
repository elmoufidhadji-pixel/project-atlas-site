import { expect, test } from "@playwright/test";

test("homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Traceurs GPS/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Découvrir les trackers/i })).toBeVisible();
});

test("trackers listing loads", async ({ page }) => {
  await page.goto("/trackers");
  await expect(page.getByRole("heading", { name: "Trackers Atlas" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Voir le modèle" }).first()).toBeVisible();
});

test("quiz completes", async ({ page }) => {
  await page.goto("/quiz");
  await page.getByRole("button", { name: "Véhicule" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();

  await page.getByRole("button", { name: "Autonomie" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();

  await page.getByRole("button", { name: "France / UE" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();

  await page.getByRole("button", { name: "Équilibré" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();

  await expect(page.getByText("Recommandation", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Voir la page tracker/i })).toBeVisible();
});

test("cart loads (Shopify integration)", async ({ page }) => {
  const hasShopifyEnv = Boolean(
    process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  );

  if (!hasShopifyEnv) {
    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: /Panier Shopify/i })).toBeVisible();
    await expect(page.getByText(/Configuration requise/i)).toBeVisible();
    return;
  }

  await page.goto("/shop");
  await expect(page.getByRole("heading", { name: /Boutique Atlas/i })).toBeVisible();

  const firstPdpLink = page.getByRole("link", { name: /Voir la fiche/i }).first();
  await expect(firstPdpLink).toBeVisible();
  await firstPdpLink.click();

  await page.getByRole("button", { name: /Ajouter au panier/i }).click();
  await page.getByRole("link", { name: "Voir le panier" }).click();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole("heading", { name: "Votre panier" })).toBeVisible();
});
