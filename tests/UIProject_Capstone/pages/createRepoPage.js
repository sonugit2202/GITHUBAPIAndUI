export default class CreateRepoPage {
  constructor(page) {
    this.page = page;
    this.newRepoButton = page.locator('a[href="/new"]');
    this.repoName = page.locator('#repository_name');
    this.createButton = page.locator('button:has-text("Create repository")');
  }

  async createRepo(name) {
    await this.newRepoButton.click();
    await this.repoName.fill(name);
    await this.createButton.click();
  }
}