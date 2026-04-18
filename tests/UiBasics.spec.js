const {test,expect, chromium} = require('@playwright/test');
const { promiseHooks } = require('v8');

test.describe.configure({ mode: 'parallel' });

test('Browser context Playwright test',async ({browser})=>
{
   
   const context = await browser.newContext();
   const page = await browser.newPage();
  
   const userName = page.locator("#username");
   const password = page.locator("#password");

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   console.log(await page.title());
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   await userName.fill("Rahul Shetty");
   await password.fill("asdfg");
   await page.locator("#signInBtn").click();
   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText("Incorrect")

   await userName.fill("");
   await userName.fill("rahulshettyacademy");
   await password.fill("");
   await password.fill("learning");
   await page.locator("#signInBtn").click();

   console.log(await page.locator(" .card-body a").first().textContent());
   console.log(await page.locator(" .card-body a").nth(2).textContent());
   const title = await (page.locator(" .card-body a").allTextContents());
   console.log( (title));
});


test('First Playwright test',async ({page})=>
{
   await page.goto("https://www.google.com/")
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");
});

test('UI Controls',async ({page})=>
{ 
   const userName = page.locator("#username");
   const password = page.locator("#password");

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   console.log(await page.title());
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   await userName.fill("Rahul Shetty");
   await password.fill("asdfg");

   const dropdown = page.locator("select.form-control");
   await dropdown.selectOption("Consultant")

   const radioBtn = page.locator(".radiotextsty").last();
   await radioBtn.click();
   
   await expect(radioBtn).toBeChecked();
   await page.locator("#okayBtn").click();

   await page.locator("#terms").click()
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck()
   expect (await page.locator("#terms").isChecked()).toBeFalsy();
   
   const documentLink = page.locator("[href*='documents-request']")

   await expect (documentLink).toHaveAttribute("class","blinkingText");
   
});

test('Child page control',async ({browser})=>
{ 
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   
   const documentLink = page.locator("[href*='documents-request']")
   const [newPage] = await Promise.all([
   context.waitForEvent("page"),
   documentLink.click(),]);

   const text = await newPage.locator(".red").textContent();
   const arraytext = text.split("@")
   const array01 =  arraytext[1].split(" ")
   const domain =  array01[0]
   //console.log(domain);

   await page.locator("#username").fill(domain);
   console.log(await page.locator("#username").inputValue());
   
});


//basic function outline
test("First test to start work", async ({browser})=>
{
 const context = await browser.newContext();
 const page = await context.newPage();
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
});
//both function are same working, in second function page fixtures used to reduce code writing,
//  it will automatically open new broswer and new page
