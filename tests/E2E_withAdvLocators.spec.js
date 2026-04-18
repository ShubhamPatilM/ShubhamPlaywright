const {test,expect} = require('@playwright/test');

test('Handling page elements with special locators',async ({page})=>
{
   
   const productName = "ZARA COAT 3";
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");

   await page.getByPlaceholder("email@example.com").fill("patilmshubham222@gmail.com");
   await page.getByPlaceholder("enter your passsword").fill("Shubham@25");
   await page.getByRole("button",{name:"login"}).click()
   
   console.log(await page.title());
   await page.waitForLoadState('networkidle'); // to wait untill all api executes
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();
   
   await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
   
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
   
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();

   const orderID = await page.locator('label.ng-star-inserted').textContent(); 
   
});