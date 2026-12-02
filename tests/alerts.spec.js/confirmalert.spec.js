
const{test,expect}=require('@playwright/test');
test('ConfirmAlert',async({page})=>{
 
    await page.goto('https://letcode.in/alert');

    page.once('dialog',async dialog=>{
    console.log(dialog.message())
      await dialog.accept();
     })

    await page.locator("//button[@id='confirm']").click();

    await page.waitForTimeout(2000);

})
