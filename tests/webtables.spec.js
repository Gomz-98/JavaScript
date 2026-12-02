    
const {page,expect}=require('@playwright/test');

test('webtables',async({page})=>{

    await page.goto('https://www.w3schools.com/html/html_tables.asp');

    const table=await page.locator('//table[1]').textContent();

    const row=await page.locator('((//table)[1]/tbody/tr)[5]').textContent();
    console.log(row);

    const cell=await page.locator('((//table)[1]/tbody/tr)[4]/td[3]').textContent();
    console.log(cell);

    await page.waitForTimeout(5000);


})