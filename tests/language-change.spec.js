const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('Successful language change by authorized user', async ({ page }) => {
  await page.goto('/wiki/Main_Page');
  await page.click('text=Log in');
  await page.fill('#wpName1', process.env.USERNAME);
  await page.fill('#wpPassword1', process.env.PASSWORD);
  await page.click('#wpLoginAttempt');
  await page.locator('#vector-user-links-dropdown-checkbox').click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await page.locator('#pt-preferences a').click({ force: true });
  await page.getByRole('button', { name: 'More language settings',exact: true }).click();
  await page.getByRole('button', { name: 'українська' }).click();
  await page.getByRole('button', { name: 'Застосувати налаштування' }).click();
  await page.getByRole('button', { name: 'Особисті інструменти' }).check();
  await page.getByRole('link', { name: 'Вийти' }).click();
  await page.locator('#vector-user-links-dropdown-checkbox').click();
  await expect(page.locator('text=Вийти')).toBeVisible();
});