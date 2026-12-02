
import {test,expect}from'@playwright/test';
test('frames',async({page})=>{

    await page.goto('https://letcode.in/frame');

    // Finding Frame --> using FrameLocator
    const outerFrame=page.frameLocator('//iframe[@title="First Frame"]')
    //Navigate to Outer Frame
    await outerFrame.locator('//input[@placeholder="Enter name"]"]').fill('Greens');

    await page.waitForTimeout(3000)

})

await page.goto