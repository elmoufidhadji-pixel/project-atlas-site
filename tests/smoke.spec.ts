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

test("cart loads (mock add to cart)", async ({ page }) => {
  await page.goto("/shop/atlas-classic");
  await page.getByRole("button", { name: /Ajouter au panier/i }).click();
  await page.getByRole("button", { name: "Aller au panier" }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole("heading", { name: "Votre panier" })).toBeVisible();
  await expect(page.getByText("Atlas Classic")).toBeVisible();
});
