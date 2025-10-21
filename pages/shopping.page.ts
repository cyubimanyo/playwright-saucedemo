import { Page, expect } from '@playwright/test';
import { ShoppingLocator } from '../locators/shopping.locator';

export class ShoppingPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addItemsToCart() {
    const items = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ];

    for (const item of items) {
      await this.page.waitForSelector(ShoppingLocator.selectItemShopping(item));
        
      // Click Item
      await this.page.locator(ShoppingLocator.selectItemShopping(item)).click();
      await this.page.waitForTimeout(500);

      // Click Add to Cart
      await this.page.locator(ShoppingLocator.btnAddToCart).click();
      await this.page.waitForTimeout(500);

      // Screenshot per item
      await this.page.screenshot({
        path: `screenshots/Success Add ${item}.png`,
        fullPage: true,
      });

      await this.assertAddToChartSuccess();

      // Click Back to Products
      await this.page.locator(ShoppingLocator.btnBackToProducts).click();
      await this.page.waitForTimeout(500);
    }
  }

  async assertAddToChartSuccess() {
    await this.page.waitForSelector(ShoppingLocator.btnRemove, { timeout: 3000 });
    await expect(this.page.locator(ShoppingLocator.btnRemove)).toBeVisible();
    await this.page.screenshot({ path: 'screenshots/Add To Chart Success.png' });
  }
}
