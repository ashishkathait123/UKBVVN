import { test as base, expect, type Page } from "@playwright/test";
import path from "path";

export type DemoRoleKey =
  | "applicant"
  | "block_officer"
  | "district_officer"
  | "committee_member"
  | "bank_officer"
  | "state_officer"
  | "finance_officer"
  | "training_officer"
  | "training_provider"
  | "auditor"
  | "super_admin";

export const SCREENSHOT_DIR = path.join(process.cwd(), "docs", "qa", "screenshots");

export async function switchLanguage(page: Page, target: "hi" | "en") {
  const htmlLang = await page.locator("html").getAttribute("lang");
  if (htmlLang === target) return;
  await page.getByRole("button", { name: /Toggle language/i }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", target);
}

export async function switchDemoRole(page: Page, role: DemoRoleKey) {
  await page.getByRole("button", { name: /Accessibility controls/i }).click();
  await page.locator("select").last().selectOption(role);
  await page.waitForTimeout(300);
}

export async function resetDemoData(page: Page) {
  await page.goto("/admin/settings");
  // Ensure super_admin if blocked
  const restricted = await page.getByText(/Access Restricted|पहुंच प्रतिबंधित/i).count();
  if (restricted > 0) {
    await switchDemoRole(page, "super_admin");
    await page.goto("/admin/settings");
  }
  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: /Reset Demo Data|डेमो डेटा रीसेट करें/i }).click();
  await page.waitForTimeout(300);
}

export async function captureScreenshot(page: Page, fileName: string, fullPage = false) {
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, fileName), fullPage });
}

export const test = base.extend({});
export { expect };
