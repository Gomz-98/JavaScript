
const {test,expect}=require('@playwright/test');

test('Launch Amazon',async({page})=>{

    await page.goto("https://www.amazon.in/");

    await page.locator("//input[@type='text']")

    await page.locator("//span[@class='nav-cart-icon nav-sprite']")

    await page.locator("//a[@aria-label='Amazon.in']")


    await page.waitForTimeout(2000)



})      