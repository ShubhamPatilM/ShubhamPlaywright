import  {test,expect,Page} from '@playwright/test';
import {LoginPage} from '../PageObjects/LoginPage';
import {DashboardPage} from '../PageObjects/DashboardPage';
import {CartPage} from '../PageObjects/CartPage';


const testData = JSON.parse(JSON.stringify(require("../PageObjects/TestData.json")));


test('Handling page elements',async ({page})=>
{   
   const loginPage = new LoginPage(page);

   await loginPage.goTo(); 
   await page.pause(); 
   await loginPage.validLogIn(testData.userName,testData.password);

   const dashboardPage = new DashboardPage(page);

   await dashboardPage.searchProducts(testData.productName);
   await dashboardPage.NavigateToCart();
   await page.pause();
   let cartPage:any;
   //const cartPage = new CartPage(page,testData.productName);
   await cartPage.verifyCart(testData.productName);

  await page.pause();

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
   
   await page.locator(".actions a ").click()
   
   //to verify order in cart with order ID
   await  expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   let orderID:any;
   orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderID);
   
   //To verify order in all orders with orderID
   await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
   const orders =  page.locator("table tbody");
   const ordersCount = await orders.count();
   for(let i=0; i<ordersCount; i++)
   {
    const rowData = orders.locator("tr").nth(i);
    let orderIDAvailable:any;
    orderIDAvailable = await rowData.locator("th").textContent();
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