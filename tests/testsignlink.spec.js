
const {test,expect}=require('@playwright/test');
test('Locateproductname',async({page})=>{

    await page.goto('https://www.amazon.in/');

    await page.locator("//span[@id='productTitle']");

    const producttitle="IQz11";
    console.log("Print Product name", producttitle);

    await page.waitForTimeout(3000);

})

