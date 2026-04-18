import { expect,test,Locator, Page } from "@playwright/test"

export class CartPage{

    
    product:Locator;
    checkout:Locator;
    page: Page;
    
    
    constructor(page:Page)
    {
        this.page = page;
        this.product = page.locator("div li").first();
        this.checkout = page.locator("text=Checkout");
        
    }

    async verifyCart(Productname:string)
    {
      await this.product.waitFor();   
      const bool = this.getProductName(Productname).isVisible();
      await expect (bool).toBeTruthy(); 
      await this.checkout.click();
    }

    async getProductName(Productname:string)
    {
         return this.page.locator("h3:has-text("+Productname+")");
    }
}

module.exports = {CartPage};