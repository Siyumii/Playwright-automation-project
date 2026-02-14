import { test, expect } from '@playwright/test';
import { CheckboxPage } from '../pages/CheckboxPage';

let checkboxPage: CheckboxPage;

test.beforeEach(async ({ page }) => {
  checkboxPage = new CheckboxPage(page);
  await checkboxPage.goto();
});

test('validate checkbox', async ({ page }) => {
  //Ensure the first checkbox is checked
  await checkboxPage.enableCheckbox(0);

  //Ensure the second checkbox is checked
  await checkboxPage.enableCheckbox(1);

  //Assert that both checkboxes are checked
  const isSecondChecked = await checkboxPage.IsChecked(0);
  const isFirstChecked = await checkboxPage.IsChecked(1);
  expect(isSecondChecked).toBeTruthy();
  expect(isFirstChecked).toBeTruthy();
});
