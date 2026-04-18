const {test,expect} = require('@playwright/test');

test("Special Locators", async({page}) =>{

await page.goto("https://rahulshettyacademy.com/angularpractice/");

await page.getByLabel("Check me out if you Love IceCreams!").check();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("asdfg");
await page.getByRole("button",{name:'Submit'}).click();
await page.getByText(" The Form has been submitted successfully!.").click();
await page.getByRole("link",{name:"Shop"}).click();
await page.waitForLoadState('networkidle');
await page.locator("app-card").filter({hasText: "Nokia Edge"}).getByRole("button").click();
await page.pause();
});