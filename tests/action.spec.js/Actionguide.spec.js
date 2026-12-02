
const {test,expect}=require('@playwright/test');

test('web tables',async({page})={
    
    await page.goto('https://www.w3schools.com/html/html_tables.asp')
})