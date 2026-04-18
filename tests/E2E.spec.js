const {test,expect} = require('@playwright/test');

test('Handling page elements',async ({page})=>
{
   
   const productName = "ZARA COAT 3";
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");

   await page.locator("#userEmail").fill("patilmshubham222@gmail.com");
   await page.locator("#userPassword").fill("Shubham@25");
   await page.locator("#login").click();

   console.log(await page.title());
   await page.waitForLoadState('networkidle'); // to wait untill all api executes
   await page.locator(".card-body b").first().waitFor();  //same like above but wait for first only 
   //const text = await page.locator(".card-body b").allTextContents();
   const productCount = await products.count();
   for(let i=0; i<productCount;++i){
    
    if(await products.nth(i).locator("b").textContent() == productName )
    {
        await products.nth(i).locator("text =  Add To Cart").click();
        break;
    }    
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();  //Used first because for locator multiple elements are displayed and if we only use it it will show error so first used to wait for first 
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect (bool).toBeTruthy();
   
   await page.locator("text=Checkout").click();
   await page.locator("input[placeholder='Select Country']").pressSequentially("Ind",{delay:200});
   
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();

   for(let i=0; i<optionsCount;++i)
   {
    const text = await dropdown.locator("[type*='button']").nth(i).textContent()
    if(text === " India")
    {
      await dropdown.locator("[type*='button']").nth(i).click();
      break;
    }
   }
   //to enter other user details
   //await page.locator(".form__cc .input").first().fill("145245217896");
   //await page.locator("select").first().selectOption("12");
   //await page.locator("select").last().selectOption("01");
   //const cvv = page.locator("div:has-text('CVV Code ')").locator(".input txt");
   //await cvv.fill("253");
   //await page.locator("Name on Card").fill("Shubham Patil");
   //await page.locator("input[name='coupon']").fill("25lakhs");
   await page.locator(".actions a ").click()
   
   //to verify order in cart with order ID
   await  expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderID);
   
   //To verify order in all orders with orderID
   await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
   const orders =  page.locator("table tbody");
   const ordersCount = await orders.count();
   for(let i=0; i<ordersCount; i++)
   {
    const rowData = orders.locator("tr").nth(i);
    const orderIDAvailable = await rowData.locator("th").textContent();
    console.log(orderIDAvailable);
    if(orderID.includes(orderIDAvailable))
    {
        await rowData.locator(".btn-primary").click();
        break;
    }
    
   }
   
   const orderDetails = await page.locator(".col-text.-main").textContent();

   expect(orderID.includes(orderDetails)).toBeTruthy();
});