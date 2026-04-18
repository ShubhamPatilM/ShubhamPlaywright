const {test,expect} = require('@playwright/test');

test('Assignment01',async ({page})=>
{
   
   await page.goto("https://rahulshettyacademy.com/client")

   await page.locator("#userEmail").fill("patilmshubham222@gmail.com");
   await page.locator("#userPassword").fill("Shubham@25");
   await page.locator("#login").click();

   console.log(await page.title());
   await page.waitForLoadState('networkidle'); // to wait untill all api executes
   await page.locator(".card-body b").first().waitFor();  //same like above but wait for first only 
   const text = await page.locator(".card-body b").allTextContents();
   console.log(text);
   

});
