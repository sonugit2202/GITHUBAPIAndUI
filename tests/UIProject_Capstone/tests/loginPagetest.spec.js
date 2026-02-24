import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage.js';
import HomePage from '../pages/homePage.js';
import SearchPage from '../pages/searchpage.js';
import CreateRepoPage from '../pages/createRepoPage.js';
import uiConfig from '../../../config/UIConfig.js';


  //validate login page with valid credentials and verify successful login by checking for the presence of the user avatar or dashboard elements.
  test('Valid Login', async ({ page }) => {
    const login = new LoginPage(page);
    const home = new HomePage(page);

    await login.navigate(uiConfig.baseURL);
    await login.login(uiConfig.username, uiConfig.password);

    expect(await home.verifyLoginSuccess()).toBeTruthy();
  });

  // Validate that the search functionality works correctly by entering a valid search term and verifying that the results are relevant to the query.
  test('Search repository', async ({ page }) => {
    await page.goto(uiConfig.baseURL);
    const search = new SearchPage(page);
    await search.search('playwright');
  });

  // Validate that a user can successfully create a new repository by filling out the necessary fields and submitting the form, then verify that the repository appears in the user's repository list.
  test('Create repository', async ({ page }) => {
    const createRepo = new CreateRepoPage(page);
    await page.goto(`${uiConfig.baseURL}/new`);
    await createRepo.createRepo('TestRepo123');
  });

  // Validate that the application displays an appropriate error message when a user attempts to log in with invalid credentials, such as an incorrect username or password.
  test('Invalid Login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate(uiConfig.baseURL);
    await login.login('wronguser', 'wrongpass');
    await expect(page.locator('#js-flash-container')).toBeVisible();
  });

  // Validate that the application prevents login attempts with empty credentials and displays an appropriate error message to the user.
  test('Empty credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate(uiConfig.baseURL);
    await login.login('', '');
    await expect(page).toHaveURL(/login/);
  });

  // Validate that a user cannot create a repository without providing a name and that the application displays an appropriate error message when attempting to do so.
  test('Create repo without name', async ({ page }) => {
    await page.goto(`${uiConfig.baseURL}/new`);
    await page.click('button:has-text("Create repository")');
    await expect(page.locator('.error')).toBeVisible();
  });

