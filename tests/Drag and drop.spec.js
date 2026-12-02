
const{test,expect}=require('@playwright/test');

test('Drag and drop web page',async({page})=>{

    await page.dragAndDrop("(//a[@class='button button-orange'])[2]","(//li[@class='placeholder'])[2]");

    await page.goto('https://demo.guru99.com/test/drag_drop.html');
     let s1=await page.locator("(//a[@class='button button-orange'])[5]");
    let d1= await page.locator("(//li[@class='placeholder'])[1]");

    await s1.dragTo(d1);

    let s2=await page.locator("(//a[@class='button button-orange'])[4]");
    let d2=await page.locator("(//li[@class='placeholder'])[4]");

    await s2.dragTo(d2);

    let s3=await page.locator("(//a[@class='button button-orange'])[6]");
    let d3=await page.locator("(//li[@class='placeholder'])[3]");

    await s3.dragTo(d3);

    await page.waitForTimeout(5000);

})

    

    
    
