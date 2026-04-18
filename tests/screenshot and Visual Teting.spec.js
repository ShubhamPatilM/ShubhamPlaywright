const {test,expect} = require("@playwright/test");

test.describe.configure({ mode: 'parallel' });


test("@smoke Screenshot and Visual test ", async ({page})=>{

   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
   await expect(page.locator("#displayed-text")).toBeVisible();

   await page.screenshot({path:"screenshot01.png"});
   await page.locator("#displayed-text").screenshot({path:"PArtialSnap01.png"});

   await page.locator("#hide-textbox").click();

   await expect(page.locator("#displayed-text")).toBeHidden();
   await page.screenshot({path:"screenshot02.png"});

});

test("Visual testing", async ({page})=>{

   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
   expect (await page.screenshot()).toMatchSnapshot("screenshot01.png");
    expect (await page.screenshot()).toMatchSnapshot("screenshot10.png");

});

test("Visual testing01", async ({page})=>{

   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
   expect (await page.screenshot()).toMatchSnapshot("screenshot01.png");
    expect (await page.screenshot()).toMatchSnapshot("screenshot10.png");

});