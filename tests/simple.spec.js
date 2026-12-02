
const{test,expect}=require('@playwright/test');
test('Simple Alert',async({page})=>{

    await page.goto('https://letcode.in/alert');

    page.once('dialog',async dialog=>{
        console.log(dialog.message())
        await dialog.accept();
    })
    await page.locator("//button[@id='accept']").click();

    await page.waitForTimeout(3000)

})