import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet');
  await page.getByRole('link', { name: ' Others' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('nandinidhangar');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('a').filter({ hasText: 'PROJECT OPERATIONS' }).click();
  await page.getByRole('link', { name: ' Projects' }).click();
  await page.getByRole('button', { name: 'Select Project' }).click();
  await page.getByRole('option', { name: 'Rysun QC' }).click();
  await page.locator('span').filter({ hasText: 'Client' }).click();
  await page.getByText('Internal (Rysun)').click();
  await page.getByRole('radio', { name: 'KCS' }).check();
});