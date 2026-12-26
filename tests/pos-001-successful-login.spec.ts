import { test, expect } from './fixtures/test-fixtures';

test('POS-001 - Successful login with valid credentials', async ({ loginPage, page }) => {
  await loginPage.username.fill('Admin');
  await loginPage.password.fill('admin123');
  await loginPage.loginButton.click();

  await expect(page).toHaveURL(/\/dashboard\/index/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
