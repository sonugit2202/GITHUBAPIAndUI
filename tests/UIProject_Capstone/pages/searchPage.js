export default class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input[placeholder="Search or jump to..."]');
  }

  async search(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchBox.press('Enter');
  }
}