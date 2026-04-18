const { test, expect } = require('@playwright/test');

test.describe('LoginPage Practise', () => {
  test('should log in successfully with valid credentials', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');
    await page.locator('#signInBtn').click();

    await expect(page.locator('.card-body')).toBeVisible();
  });
});


//Created using AI for practce p