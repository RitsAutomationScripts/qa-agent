import { test, expect } from './fixtures/test-fixtures';

test.describe('TC-001 - Verify OrangeHRM login page controls', () => {
  test('displays the username, password, login, and forgot-password controls', async ({ loginPage }) => {
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPasswordControl).toBeVisible();
  });
});
