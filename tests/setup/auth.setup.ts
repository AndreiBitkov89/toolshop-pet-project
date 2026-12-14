import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { Header } from '../../src/components/Header';
import { users, authFile, type DemoUser } from '../../src/data/users';

async function loginAndSave(page: import('@playwright/test').Page, user: DemoUser, landing: RegExp, file: string) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(user.email, user.password);

  await expect(page).toHaveURL(landing);
  await expect(new Header(page).userMenu).toContainText(user.fullName);

  await page.context().storageState({ path: file });
}

setup('authenticate as customer', async ({ page }) => {
  await loginAndSave(page, users.customer, /\/account$/, authFile.customer);
});

setup('authenticate as admin', async ({ page }) => {
  await loginAndSave(page, users.admin, /\/admin\/dashboard$/, authFile.admin);
});
