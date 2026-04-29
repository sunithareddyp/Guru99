import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test('Guru99 Register + Login Flow (POM)', async ({ page }) => {

  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);

  const email = `sunitha${Date.now()}@gmail.com`;

  // Registration
  await registerPage.navigate();
  await registerPage.fillForm(email);
  await registerPage.submit();
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

  // Login
  await loginPage.login(email, 'Newyork@40');
  await loginPage.verifyLoginSuccess();

  await expect(page).toHaveURL(/header.php/);
});