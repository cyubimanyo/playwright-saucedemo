import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/login.page';
import { LoginData } from '../data/login.data';

test.describe('SauceDemo Login Tests', () => {

  // # 1
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await allure.step('Open Login Oage', async () => {
      await loginPage.goto();
      await page.screenshot({ path: 'screenshots/open_page.png' });
      await allure.attachment('Login Page', await page.screenshot(), 'image/png');
    });

    await allure.step('Perform login', async () => {
      await loginPage.login(LoginData.validUser.username, LoginData.validUser.password);
      await allure.attachment('After Login', await page.screenshot(), 'image/png');
    });

    await allure.step('Verify login success', async () => {
      await loginPage.assertLoginSuccess();
      await allure.attachment('Login Success Page', await page.screenshot(), 'image/png');
    });
  });

  // # 2
  test('should login failed with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await allure.step('Open Login Page', async () => {
      await loginPage.goto();
      await page.screenshot({ path: 'screenshots/open_page.png'});
      await allure.attachment('Login Page', await page.screenshot(), 'image/png');
    });

    await allure.step('Perform Login', async () => {
      await loginPage.login(LoginData.invalidUser.username, LoginData.invalidUser.password);
      await allure.attachment('After Login', await page.screenshot(), 'image/png');
    });

    await allure.step('Veriify login failed', async () => {
      await loginPage.assertLoginFailed();
      await allure.attachment('Login Failed Page', await page.screenshot(), 'image/png');
    });

  });

});
