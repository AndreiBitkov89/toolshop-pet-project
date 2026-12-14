import { test, expect } from '../../../src/fixtures';
import { LoginPage } from '../../../src/pages/LoginPage';
import { Header } from '../../../src/components/Header';
import { users } from '../../../src/data/users';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test.describe('with valid credentials', () => {
    test('customer lands on My account', async ({ page }) => {
      await loginPage.login(users.customer.email, users.customer.password);

      await expect(page).toHaveURL(/\/account$/);
      await expect(page.getByTestId('page-title')).toHaveText('My account');
      await expect(new Header(page).userMenu).toContainText(users.customer.fullName);
    });

    test('admin lands on the dashboard', async ({ page }) => {
      await loginPage.login(users.admin.email, users.admin.password);

      await expect(page).toHaveURL(/\/admin\/dashboard$/);
      await expect(new Header(page).userMenu).toContainText(users.admin.fullName);
    });
  });

  test.describe('with invalid input', () => {
    test('unknown user sees an error and stays signed out', async ({ page }) => {
      await loginPage.login('no-such-user@example.com', 'wrongPass123');

      await loginPage.expectError('Invalid email or password');
      await expect(page).toHaveURL(/\/auth\/login$/);
      await expect(new Header(page).signInLink).toBeVisible();
    });

    test('empty form shows required-field errors', async () => {
      await loginPage.submitButton.click();

      await expect(loginPage.emailError).toContainText('Email is required');
      await expect(loginPage.passwordError).toContainText('Password is required');
    });

    test('malformed email shows a format error', async () => {
      await loginPage.login('not-an-email', 'wrongPass123');

      await expect(loginPage.emailError).toContainText('Email format is invalid');
    });
  });
});
