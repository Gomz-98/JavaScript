
import{test,expect}from"@playwright/test";
test("page",async({page})=>{
    await page.goto("https://www.instagram.com/");
    const username=await page.locator("//input[@name='email']");
    await username.fill("gomz.98.thi");

    const Password=await page.locator("//input[@type='password']");
    await Password.fill("Goms98");

    await username.dblclick();
    await username.click({button: 'right'});

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    

    await page.waitForTimeout(3000);
})