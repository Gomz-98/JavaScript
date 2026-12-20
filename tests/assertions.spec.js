const {test,expect}=require('@playwright/test');
test('assertion',async({page})=>{

    await page.goto('https://www.amazon.in/');


    const inputPass=await page.locator('//input[@id="twotabsearchtextbox"]');

    await expect(page).toHaveURL('https://www.amazon.in/');
    await expect(inputPass).toBeVisible();
    await expect(inputPass).toBeEnabled();
    await inputPass.fill("Mobilephones");

    await expect(inputPass).toHaveValue('Mobilephones');
    console.log('Passed');
    
    await page.waitForTimeout(5000);
})
await page.locator('//a[@target="_blank"]')