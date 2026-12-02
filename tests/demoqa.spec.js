
const {test,expect}=require("@playwright/test");
test("Check elements for xpath",async({page})=>{

    await page.goto("https://demoqa.com/elements");


    //Xpath for Text Box//
    await page.locator('//input[@placeholder="Full Name"]')
    await page.locator('//input[@placeholder="name@example.com"]')
    await page.locator('//textarea[@placeholder="Current Address"]')
    await page.locator('//textarea[@id="permanentAddress"]')
    
    //Xpath for Check Box//
    await page.getByText("Home")

    //Xpath for Radio Button//
    await page.locator('//input[@id="yesRadio"]')
    await page.locator('//input[@id="impressiveRadio"]')
    await page.locator('(//div[@class="col-auto form-check"])[3]')

    //Xpath for web tables//

    await page.locator('//select[@class="form-control"]')
    await page.locator('(//button[@type="button"])[3]')
    await page.locator('//input[@placeholder="Type to search"]')
    await page.getByText('Add')
    await page.getByText('First Name')
    await page.getByText('Last Name')
    await page.getByText('Age')
    await page.getByText('Email')
    await page.getByText('Salary')
    await page.getByText('Department')
    await page.getByText('Action')
    await page.getByText('First')
    await page.getByText('Previous')
    await page.getByText('Next')
    await page.getByText('Last')

    //Xpath for Buttons//
    await page.locator('//button[@id="doubleClickBtn"]')
    await page.getByText("Click Me")

    //Xpath for links//
    await page.locator('//a[@id="simpleLink"]')
    await page.locator('//a[@id="dynamicLink"]')
    await page.locator('//a[@id="created"]')
    await page.locator('//a[@id="no-content"]')
    await page.locator('//a[@id="moved"]')
    await page.locator('//a[@id="bad-request"]')
    await page.locator('//a[@id="unauthorized"]')
    await page.locator('//a[@id="forbidden"]')
    await page.locator('//a[@id="invalid-url"]')

    //Xpath for Broken links//

   await page.getByText("Valid image") 
   await page.getByText("Broken image")
   await page.getByText("Valid Link")
   await page.getByText("Click Here for Valid Link")
   await page.getByText("Broken Link")
   await page.getByText("Click Here for Broken Link")

   //Xpath for Upload and download//
   
   await page.locator('//a[@id="downloadButton"]')
   await page.locator('//input[@id="uploadFile"]')

   //Xpath for dynamic properties//
   await page.locator('//p[@id="t6vHu"]')
   await page.getByText("Will enable 5 seconds")
   await page.getByText("Color Change")
   await page.getByText("Visible After 5 Seconds")


   await page.waitForTimeout(20000)
})

