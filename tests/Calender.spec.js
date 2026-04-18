const {test,expect} = require("@playwright/test");

test("calendar handling", async ({page})=>
{
    const year = "2026";
    const monthNumber = "10";
    const date = "15";
    const expectdeList = [monthNumber,date,year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

    await page.locator(".react-date-picker__inputGroup").click();

    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.getByText(year).click()
    await page.locator(".react-calendar__tile").nth(monthNumber-1).click();
    await page.locator("//abbr [text()="+date+"]").click();
    

    const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
    for(let i =0; i<expectdeList.length;i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectdeList[i]);
    }

}
);