import { Page, expect } from '@playwright/test';
import { LoginLocator } from '../locators/login.locator';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ### Navigate to login page and maximize window ### //
  async goto() {
    await this.page.goto('https://www.saucedemo.com/', { waitUntil: 'domcontentloaded' });
    
    // Maximize window (by setting viewport)
    const screen = await this.page.evaluate(() => ({
      width: window.screen.width,
      height: window.screen.height,
    }));
    await this.page.setViewportSize({ width: screen.width, height: screen.height });

    await this.page.waitForTimeout(1000); // small delay
    await this.page.screenshot({ path: 'screenshots/login_page_loaded.png' });
  }

  // ### Perform login with given credentials ### //
  async login(username: string, password: string) {
    await this.page.waitForSelector(LoginLocator.usernameInput);
    await this.page.locator(LoginLocator.usernameInput).fill(username);
    await this.page.waitForTimeout(300); // delay biar realistis

    await this.page.locator(LoginLocator.passwordInput).fill(password);
    await this.page.waitForTimeout(300);

    await this.page.locator(LoginLocator.loginButton).click();
    await this.page.screenshot({ path: 'screenshots/after_login_click.png' });
  }

  // ### Verify login success ### //
  async assertLoginSuccess() {
    await this.page.waitForURL(/inventory.html/, { timeout: 5000 });
    await expect(this.page).toHaveURL(/inventory.html/);
    await this.page.screenshot({ path: 'screenshots/login_success.png' });
  }

  // ### Verify login failure ### //
  async assertLoginFailed() {
    await this.page.waitForSelector(LoginLocator.errorMessage, { timeout: 3000 });
    await expect(this.page.locator(LoginLocator.errorMessage)).toBeVisible();
    await this.page.screenshot({ path: 'screenshots/login_failed.png' });
  }
}
