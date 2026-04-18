const {test,expect,request} = require('@playwright/test');
const { validateHeaderValue } = require('http');
const loginPayload = {userEmail: "patilmshubham222@gmail.com", userPassword: "Shubham@25"};
const orderPayload ={"orders":[{country: "British Indian Ocean Territory",productOrderedId: "6960eac0c941646b7a8b3e68"}]
}
let token
let orderID

test.beforeAll( async ()=> {

    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
      data:loginPayload
    })

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await  loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
           data:orderPayload,
           Headers:{
                     'authorization':token,
                      'content-type':'application/json'
                   },
        }
    );
    const orderResponseJson = orderResponse.json();
    console.log(orderResponseJson);
    orderID = orderResponseJson.orders;

});

test('Handling page elements',async ({page})=>
{
   
   const productName = "ZARA COAT 3";
   
   await page.addInitScript( value =>
   {
      window.localStorage.setItem('token',value);
   },token
   );
   await page.goto("https://rahulshettyacademy.com/client");
   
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
   
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderID.includes(orderIdDetails)).toBeTruthy();
});