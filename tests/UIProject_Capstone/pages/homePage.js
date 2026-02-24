export default class HomePage {
  constructor(page) {
    this.page = page;
    this.profileIcon = page.locator('summary[aria-label="View profile and more"]');
  }

  async verifyLoginSuccess() {
    await this.page.waitForLoadState('networkidle');
    return await this.profileIcon.isVisible();
  }
}