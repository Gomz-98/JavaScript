
const {test,expect}=require('@playwright/test');
test('Frames',async({page})=>{

    await page.goto('https://letcode.in/frame');

    const outerFrame=await page.frameLocator('(//iframe[@id="firstFr"])[1]');

    await outerFrame.locator('//input[@name="fname"]').fill('Gomz');

    await outerFrame.locator('(//input[@type="text"])[2]').fill('thi');

    const innerFrame=await outerFrame.locator('(//iframe[@src="/innerframe"])[10]');

    await innerFrame.locator('//*[@id="root"]/div/div/div/input').fill('gomz.98.thi@gmail.com');

    await page.waitForTimeout(5000);

})
