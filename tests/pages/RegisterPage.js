export class RegisterPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('https://demo.guru99.com/insurance/v1/index.php');
    await this.page.getByRole('link', { name: 'Register' }).click();
  }

  async fillForm(email) {
    await this.page.getByLabel('Title').selectOption('Miss');

    await this.page.getByRole('textbox', { name: 'First name' }).fill('Sunitha');
    await this.page.getByRole('textbox', { name: 'Surname' }).fill('Reddy');

    await this.page.getByRole('textbox', { name: 'Phone' }).fill('7338002382');

    await this.page.locator('#user_dateofbirth_1i').selectOption('1995');
    await this.page.locator('#user_dateofbirth_2i').selectOption('1');
    await this.page.locator('#user_dateofbirth_3i').selectOption('19');

    await this.page.getByLabel('Provisional').check();
    await this.page.getByLabel('Licence Period').selectOption('5');
    await this.page.getByLabel('Occupation').selectOption({ label: 'Engineer' });

    await this.page.getByRole('textbox', { name: 'Street' }).fill('Test Street');
    await this.page.getByRole('textbox', { name: 'City' }).fill('Stuttgart');
    await this.page.getByRole('textbox', { name: 'County' }).fill('Germany');
    await this.page.getByRole('textbox', { name: 'Post code' }).fill('735380');

    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);

    await this.page.getByRole('textbox', { name: 'Password' }).fill('Newyork@40');
    await this.page.locator('#user_user_detail_attributes_password_confirmation')
      .fill('Newyork@40');
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Create' }).click();
  }

  async verifyRegistrationSuccess() {
    await this.page.getByRole('heading', { name: 'Login' }).isVisible();
  }
}