

const {test,expect}=require('@playwright/test');
test('Full Page Screenshot',async({page})=>{

    await page.goto('https://www.canarabank.bank.in/pages/net-banking');

    //await page.screenshot({path:"Screenshots//CanarabankHomePage.png"})

    // await page.screenshot({path:"Screenshots//CanarabankFullPage.png",fullPage:true})

    await page.locator("(//img[@src='/documents/d/guest/ib_2221223-1'])[1]").screenshot({path:"screenshots//Particularelement.png"})
})

