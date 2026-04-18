import { expect,test,Locator, Page } from "@playwright/test";

export class LoginPage {

   page:Page;
   userName:Locator;
   password:Locator;
   signInBtn:Locator;
    constructor(page:Page)
    {
      this.page= page;
      this.userName= page.locator("#userEmail");
      this.password= page.locator("#userPassword");
      this.signInBtn= page.locator("#login");
    }

    async goTo(){
          await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validLogIn(userName:string,password:string)
     {
       await this.userName.fill(userName);
       await this.password.fill(password);
       await this.signInBtn.click();
       await this.page.waitForLoadState('networkidle');

    }
}

module.exports = {LoginPage};