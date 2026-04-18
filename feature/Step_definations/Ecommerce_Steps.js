const {Given,When,Then} = require("@cucumber/cucumber");
const {expect,playwright} = require('@playwright/test');

import {LoginPage} from '../../PageObjects/LoginPage';
import {DashboardPage} from '../../PageObjects/DashboardPage';
import {CartPage} from '../../PageObjects/CartPage';

Given("{string} and {string} for excommerce site", async function(userName,Password)
{

   const browser = await playwright.chromiumn.launch();
   const context = await browser.newcontext();
   const page = await context.newpage();
   this.loginPage = new LoginPage(page);

   await  this.loginPage.goTo(); 
   await  this.loginPage.validLogIn(userName,Password);
}
);
When("Add {string} to cart", async function(productName){

   const dashboardPage = new DashboardPage(page);
   await dashboardPage.searchProducts(productName);
   await dashboardPage.NavigateToCart();
   
 });

 Then("verify {string} added to cart", async function(productName){
   //const CartPage = new CartPage(page);
   await CartPage.verifyCart(productName);

 });