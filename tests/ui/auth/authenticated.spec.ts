import { test, expect } from '../../../src/fixtures';
import { Header } from '../../../src/components/Header';
import { users, authFile } from '../../../src/data/users';

test.describe('Saved auth state', () => {
  test.describe('as customer', () => {
    test.use({ storageState: authFile.customer });

    test('opens My account without logging in', async ({ page }) => {
      await page.goto('/account');

      await expect(page.getByTestId('page-title')).toHaveText('My account');
      await expect(new Header(page).userMenu).toContainText(users.customer.fullName);
      await expect(new Header(page).signInLink).toBeHidden();
    });
  });

  test.describe('as admin', () => {
    test.use({ storageState: authFile.admin });

    test('opens the dashboard without logging in', async ({ page }) => {
      await page.goto('/admin/dashboard');

      await expect(page).toHaveURL(/\/admin\/dashboard$/);
      await expect(new Header(page).userMenu).toContainText(users.admin.fullName);
    });
  });
});
