import { expect,test,Locator, Page } from "@playwright/test";

export class DashboardPage{

    page: Page
    products:Locator;
    cart:Locator;

    constructor(page:Page)
    {
      this.page=page;
      this.products=page.locator(".card-body");
      this.cart = page.locator("[routerlink*='cart']");
    }

    async searchProducts(productName:string)
    {
       const productCount = await this.products.count();
       for(let i=0; i<productCount;++i)
     {

       if(await this.products.nth(i).locator("b").textContent() == productName )
       {
        await this.products.nth(i).locator("text =  Add To Cart").click();
        break;
       }    
      }
     }

     async NavigateToCart()
     {
        await this.cart.click();
     }
}

module.exports = {DashboardPage};