export default class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#login_field');
    this.password = page.locator('#password');
    this.signIn = page.locator('input[type="submit"]');
  }

  async navigate(url) {
    await this.page.goto(`${url}/login`);
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signIn.click();
  }
}