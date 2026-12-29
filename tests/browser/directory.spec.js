import { test, expect } from '@playwright/test';

test('the page shows the company directory', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tarrowick');
  await expect(page.getByText('1,200 users across 5 floors')).toBeVisible();

  // 16 departments, plus one row for remote staff.
  await expect(page.locator('#directory tr')).toHaveCount(17);
});
