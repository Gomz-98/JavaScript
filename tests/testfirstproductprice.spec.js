
const {test,expect}=require('@playwright/test');

test('LocateProductprice',async({page})=>{

    await page.goto("https://www.amazon.in/");

    await page.locator("//*[@id='main-image-container']")

    const productprice=100;
    console.log("The Price of the product is", productprice);


})