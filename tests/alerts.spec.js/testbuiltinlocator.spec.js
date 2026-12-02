
const {test,expect}=require('@playwright/test');
test('Amazon',async({page})=>{
    
    await page.goto("https://www.amazon.in/");

    //using Xpath//

    await page.locator("//input[@placeholder='Search Amazon.in']").fill("iphone 18 pro");

    //using Built in locator//

    await page.getByPlaceholder("Search Amazon.in").fill("iphone 18 pro");

    //built in locator// getByText

    await page.getByText("")

    await page.waitForTimeout(5000);
})


