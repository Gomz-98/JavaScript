
const {test} = require('@playwright/test')

test('LaunchBrowser',async({page})=>{

    await page.goto('https://www.facebook.com');

    const pagetitle = await page.title()
    console.log(pagetitle)

    const pageurl = await page.url();
    console.log(pageurl)

    await page.waitForTimeout(1000);

})

