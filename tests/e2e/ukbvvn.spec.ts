import { test, expect, captureScreenshot, switchDemoRole, switchLanguage } from "./fixtures";

const ALL_STATIC_ROUTES = [
  "/",
  "/about",
  "/schemes",
  "/schemes/PM_AJAY_IND",
  "/eligibility",
  "/notices",
  "/faqs",
  "/contact",
  "/login",
  "/register",
  "/applicant",
  "/applicant/applications",
  "/applicant/applications/new",
  "/applicant/applications/app-001",
  "/applicant/applications/app-014/edit",
  "/applicant/documents",
  "/applicant/grievances",
  "/applicant/notifications",
  "/applicant/profile",
  "/officer",
  "/officer/cases/app-002",
  "/district",
  "/district/applications",
  "/district/committee",
  "/district/reports",
  "/state",
  "/state/schemes",
  "/state/districts",
  "/state/approvals",
  "/state/reports",
  "/finance",
  "/finance/bank-queue",
  "/finance/sanctions",
  "/finance/disbursements",
  "/training",
  "/training/batches",
  "/training/provider",
  "/admin",
  "/admin/users",
  "/admin/schemes",
  "/admin/masters",
  "/admin/audit",
  "/admin/data-migration",
  "/admin/settings",
];

test.describe("UKBVVN Phase 4 E2E Suite", () => {
  test("Public homepage in Hindi & English + photographic carousel + cookie banner", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/");
    await expect(page.locator("img[src='/images/uttarakhand-govt-logo.png']")).toBeVisible();
    await expect(page.locator("img[src='/images/banners/women-artisans.jpg']")).toBeVisible();
    await captureScreenshot(page, "01-home-hi-desktop.png", true);

    await switchLanguage(page, "en");
    await expect(page.getByText(/Uttarakhand Bahuuddeshiya/i).first()).toBeVisible();
    await captureScreenshot(page, "02-home-en-desktop.png", true);

    // Dismiss cookie consent if visible
    const acceptBtn = page.getByRole("button", { name: /Accept All|सभी कुकीज़ स्वीकार करें/i });
    if (await acceptBtn.count()) {
      await acceptBtn.click();
    }

    expect(errors).toEqual([]);
  });

  test("Schemes listing, detail & eligibility pre-check", async ({ page }) => {
    await page.goto("/schemes");
    await switchLanguage(page, "en");
    await expect(page.getByText(/PM-AJAY Bank-Financed/i)).toBeVisible();
    await captureScreenshot(page, "03-schemes-list.png");

    await page.goto("/schemes/PM_AJAY_IND");
    await expect(page.getByText(/PMAJAYLOANFORM.pdf/i).first()).toBeVisible();
    await captureScreenshot(page, "04-scheme-detail.png");

    await page.goto("/eligibility");
    await page.getByRole("button", { name: /Check Eligibility/i }).click();
    await expect(page.getByText(/Likely Match/i).first()).toBeVisible();
  });

  test("Applicant journey: dashboard, conditional fields, language preservation & acknowledgement", async ({ page }) => {
    await page.goto("/applicant");
    await switchLanguage(page, "en");
    await captureScreenshot(page, "05-applicant-dashboard.png");

    await page.goto("/applicant/applications/new?scheme=PM_AJAY_IND");
    // Conditional field: rural shows BPL radio
    const projectInput = page.locator("input").nth(3);
    await projectInput.fill("Test Enterprise Demo");
    await page.getByLabel(/Rural/i).check();
    await expect(page.getByText(/BPL/i).first()).toBeVisible();

    // Switch language mid-form and confirm form value stays
    await switchLanguage(page, "hi");
    await expect(projectInput).toHaveValue("Test Enterprise Demo");
    await switchLanguage(page, "en");
    await captureScreenshot(page, "06-new-application-form.png", true);

    await page.goto("/applicant/applications/app-001");
    await expect(page.getByText(/UKBVVN-PMJ-2026-0001/i).first()).toBeVisible();
    await captureScreenshot(page, "07-application-acknowledgement.png", true);
  });

  test("RoleGuard direct URL enforcement across Applicant, Auditor & Super Admin", async ({ page }) => {
    await page.goto("/applicant");
    await switchDemoRole(page, "applicant");
    await page.goto("/admin/users");
    await expect(page.getByText(/Access Restricted|पहुंच प्रतिबंधित/i)).toBeVisible();

    await switchDemoRole(page, "auditor");
    await page.goto("/admin/audit");
    await expect(page.getByText(/Read-Only|केवल पठनीय/i).first()).toBeVisible();
    await captureScreenshot(page, "13-audit-log.png");
    await page.goto("/admin/users");
    await expect(page.getByText(/Access Restricted|पहुंच प्रतिबंधित/i)).toBeVisible();

    await switchDemoRole(page, "super_admin");
    await page.goto("/admin");
    await expect(page.getByText(/Super Administrator|सुपर एडमिनिस्ट्रेटर/i).first()).toBeVisible();
    await captureScreenshot(page, "12-admin-dashboard.png");
  });

  test("All portal dashboards screenshots (Officer, District, State, Finance, Training)", async ({ page }) => {
    await page.goto("/");
    await switchDemoRole(page, "super_admin");

    await page.goto("/officer");
    await captureScreenshot(page, "08-officer-dashboard.png");

    await page.goto("/district");
    await captureScreenshot(page, "09-district-dashboard.png");

    await page.goto("/state");
    await page.waitForTimeout(400);
    await captureScreenshot(page, "10-state-dashboard.png");

    await page.goto("/finance");
    await captureScreenshot(page, "11-finance-dashboard.png");

    await page.goto("/training");
    await captureScreenshot(page, "11b-training-dashboard.png");
  });

  test("All 43 routes render without pageerror", async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto("/");
    await switchDemoRole(page, "super_admin");
    const pageErrors: string[] = [];
    page.on("pageerror", (e) => pageErrors.push(`${page.url()}: ${e.message}`));

    for (const route of ALL_STATIC_ROUTES) {
      const res = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `Route ${route} status`).toBeLessThan(400);
    }
    expect(pageErrors).toEqual([]);
  });

  test("Mobile 390x844 homepage and applicant form (no horizontal overflow)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const overflowHome = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflowHome).toBe(false);
    await captureScreenshot(page, "14-mobile-home.png", true);

    await page.goto("/applicant/applications/new?scheme=PM_AJAY_IND");
    const overflowForm = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflowForm).toBe(false);
    await captureScreenshot(page, "15-mobile-applicant-form.png", true);
  });

  test("Clarifications 14-19: data-migration, capacity baseline, templates & PG/H2H status", async ({ page }) => {
    await page.goto("/");
    await switchDemoRole(page, "super_admin");

    // 1. Admin capacity baseline
    await page.goto("/admin");
    await expect(page.getByText(/13×2|26/).first()).toBeVisible();
    await expect(page.getByText(/95/).first()).toBeVisible();

    // 2. Data migration demo module (mapping, validation, duplicate, dry-run)
    await page.goto("/admin/data-migration");
    await expect(page.getByText(/LEG-2004-001/).first()).toBeVisible();
    await expect(page.getByText(/duplicate/i).first()).toBeVisible();
    await page.getByRole("button", { name: /Dry-Run|ड्राई-रन/i }).click();
    await expect(page.getByText(/BATCH-DEMO-002/).first()).toBeVisible();

    // 3. Bilingual notification templates preview
    await page.goto("/applicant/notifications");
    await page.getByRole("button", { name: /Preview Templates|टेम्पलेट देखें/i }).click();
    await expect(page.getByText(/sms_mock/i).first()).toBeVisible();

    // 4. Simulated Payment Gateway & Bank H2H status panel
    await page.goto("/finance/disbursements");
    await expect(page.getByText(/PG-DEMO-XXXX-2026/).first()).toBeVisible();
    await expect(page.getByText(/UTR-DEMO-XXXX/).first()).toBeVisible();
  });
});
