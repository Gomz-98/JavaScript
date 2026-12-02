
const{test,expect}=require('@playwright/test');
test('Prompt Alert',async({page})=>{

    await page.goto('https://letcode.in/alert');

    page.once('dialog',async dialog=>{
    console.log(dialog.message())
      await dialog.accept();
    })

    await page.locator("//button[@id='prompt']").click();

    await page.waitForTimeout(3000)


})
