import { test, expect } from '@playwright/test';

test.describe('Invoice Scanner Demo E2E Workflows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('User Journey 1: Workspace & Initial Sample A Loading (Embedded Mode)', async ({ page }) => {
    // Header & Footer should not be present in embedded mode
    await expect(page.locator('header')).toHaveCount(0);
    await expect(page.locator('footer')).toHaveCount(0);

    // Hero intro banner check
    await expect(page.getByText(/Interactive X-Ray Document AI Demonstration/i)).toBeVisible();

    // Default sample (Sample A) check
    await expect(page.getByText('UK Business Invoice').first()).toBeVisible();
    await expect(page.getByText('INV-2026-0847').first()).toBeVisible();
    await expect(page.getByText('Apex Systems Ltd').first()).toBeVisible();

    // Verification check pass badges
    await expect(page.getByText('100% Passed').first()).toBeVisible();
  });

  test('User Journey 2: Sample Selection & Math Error Detection (Sample D)', async ({ page }) => {
    // Click Sample D: Invoice with Errors
    const sampleDCard = page.getByRole('button', { name: /Invoice with Errors/i });
    await expect(sampleDCard).toBeVisible();
    await sampleDCard.click();

    // Wait for simulated analysis loading state to finish
    await expect(page.getByText('INV-2026-ERR')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Creative Design Studio').first()).toBeVisible();

    // Validation checks should flag subtotal mismatch error
    await expect(page.getByText('Audit Errors Detected')).toBeVisible();
    await expect(page.getByText('Expected 2,750.00, found 2,000.00')).toBeVisible();
  });

  test('User Journey 3: Image & Free-Text AI Sandbox Extraction', async ({ page }) => {
    // Check Image Sandbox tab is visible by default
    await expect(page.getByRole('button', { name: /Invoice Image Upload/i })).toBeVisible();

    // Switch to Free-Text tab
    const freeTextTab = page.getByRole('button', { name: /Free-Text Sandbox/i });
    await freeTextTab.click();

    const textarea = page.locator('textarea');
    await expect(textarea).toBeVisible();

    const extractBtn = page.getByRole('button', { name: /Extract Data/i });
    await extractBtn.click();

    // Live extraction output panel should populate
    await expect(page.getByText('Extracted Header Metadata')).toBeVisible({ timeout: 5000 });
  });

  test('User Journey 4: Export Utilities Trigger', async ({ page }) => {
    const jsonBtn = page.getByRole('button', { name: /Export JSON/i });
    const csvBtn = page.getByRole('button', { name: /Export CSV/i });

    await expect(jsonBtn).toBeVisible();
    await expect(csvBtn).toBeVisible();
  });
});
