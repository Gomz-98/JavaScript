

const {test,expect}=require('@playwright/test');
test('Particular Element Screenshot',async({page})=>{

    await page.goto('https://www.myntra.com/');


    await page.locator('//body[@oncontextmenu="return!1"]').screenshot({path:"screenshots//Particularelement.png"})
})
