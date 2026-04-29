export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async login(email, password) {
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);

    await this.page.getByRole('button', { name: 'Log in' }).click();
  }

  async verifyLoginSuccess() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForURL(/header.php/);
  }
}