import { expect, test } from "@playwright/test";

test("admin can filter action-required benefit assignments", async ({ page }) => {
  await page.goto("/admin");

  await expect(page.getByRole("heading", { name: "Creator Perk CRM" })).toBeVisible();
  await page.getByLabel("要確認のみ").check();
  await expect(page.getByText("note個別記事URLが未登録")).toBeVisible();
});

test("admin can add a new benefit assignment in demo mode", async ({ page }) => {
  await page.goto("/admin");

  await page.getByLabel("ニックネーム").fill("新規さん");
  await page.getByLabel("新規ランク").selectOption("5k");
  await page.getByRole("button", { name: "追加" }).click();

  await expect(page.getByText("新規さん")).toBeVisible();
  await expect(page.getByText("5k Special")).toBeVisible();
});

test("public page does not expose internal management memo", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "歌と特典の案内ページ" })).toBeVisible();
  await expect(page.getByText("10k対象。個別メッセージ確認済み。")).toHaveCount(0);
  await expect(page.getByText("noteリンク未登録。確認漏れ注意。")).toHaveCount(0);
});
