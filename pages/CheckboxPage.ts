import { Page, Locator } from '@playwright/test';

export class CheckboxPage {
  private readonly page: Page;
  private readonly checkboxes: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async enableCheckbox(index: number) {
    const isChecked = await this.checkboxes.nth(index).isChecked();

    if (!isChecked) {
      await this.checkboxes.nth(index).click();
    }
  }

  async IsChecked(index: number): Promise<boolean> {
    const isChecked = await this.checkboxes.nth(index).isChecked();
    return isChecked;
  }

  async goto(url: string = 'https://the-internet.herokuapp.com/checkboxes') {
    await this.page.goto(url);
  }
}
