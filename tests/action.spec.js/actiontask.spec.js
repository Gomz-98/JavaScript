
/*import{test,expect}from"@playwright/test";
test("DropDown",async({page})=>{
    await page.goto('https://letcode.in/dropdowns')
    const fruits=page.locator('//*[@id="fruits"]')
    await fruits.selectOption({index:3});
    await fruits.selectOption({value:"1"})
    await fruits.selectOption({label:'Orange'})
    await page.waitForTimeout(3000);
})*/

/*import{test,expect}from"@playwright/test";
test("DropDown",async({page})=>{
    await page.goto('https://letcode.in/dropdowns')
    const superheroes=page.locator('//*[@id="main-content"]/div/div[2]/section/div/div[1]/div/div[2]/label')
    await superheroes.selectOption({value:"bt"})
    await page.waitForTimeout(2000)
    await superheroes.selectOption({label:"Captain America"})
    await page.waitForTimeout(4000)
})*/

/*import{test,expect}from"@playwright/test";
test("DropDown",async({page})=>{
    await page.goto('https://letcode.in/dropdowns')
    const languages=page.locator('//select[@id="lang"]')
    console.log("Dropdown is enabled: ",await languages.isEnabled())
    await page.waitForTimeout(3000);
    const allText=await page.locator('//select[@id="lang"]/option').allInnerTexts();
    console.log(allText)
    await languages.selectOption({label:"Swift"})
    await page.waitForTimeout(3000)
})*/

import{test,expect}from"@playwright/test";
test('Frames',async({page})=>{
await page.goto('https://letcode.in/frame');

const outerFrame=page.frameLocator()
})