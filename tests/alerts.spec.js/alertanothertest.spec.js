
const{test,expect}=require('@playwright/test');
test('Simple Alert',async({page})=>{

    await page.goto('https://demo.automationtesting.in/Alerts.html');

    //To Handle the Simple Alert

    page.once('dialog',async dialog=>{

      console.log(dialog.message())
      await dialog.accept();

    })

    await page.locator("//a[@data-toggle='tab']").click()
    
    await page.locator("//a[@class='analystic']").click()

    //Alert Appear

    await page.locator("//a[@href='Register.html']").click()


    await page.waitForTimeout(4000)

  })
