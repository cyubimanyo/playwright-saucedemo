import { test } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/login.page';
import { ShoppingPage } from '../pages/shopping.page';
import { LoginData } from '../data/login.data';

test.only('Success add multiple items to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const shoppingPage = new ShoppingPage(page);

    await allure.step('Open Login Oage', async () => {
        await loginPage.goto();
        await page.screenshot({ path: 'screenshots/open_page.png' });
        await allure.attachment('Login Page', await page.screenshot(), 'image/png');
        });
  
    await allure.step('Perform login', async () => {
    await loginPage.login(LoginData.validUser.username, LoginData.validUser.password);
    await allure.attachment('After Login', await page.screenshot(), 'image/png');
    });

    await allure.step('Flow Add To Chart', async () => {
      await shoppingPage.addItemsToCart();
      await allure.attachment('Done Flow Add To Chart', await page.screenshot(), 'image/png');
    });
      
});
