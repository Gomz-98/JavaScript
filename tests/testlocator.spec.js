

const {test,expect}=require('@playwright/test');

test ('Amazon',async({page})=>{


    await page.goto('https://www.amazon.in/');

    //using xpath//

    await page.locator("//input[@placeholder='Search Amazon.in']").fill("iphone 18 pro");

    //Using Built in locator//

    await page.getByPlaceholder("Search Amazon.in").fill("iphone 18 pro");

    await page.locator("//input[@role='searchbox']").click()

    //built in locator// getByText

    await page.getByText("")

    })