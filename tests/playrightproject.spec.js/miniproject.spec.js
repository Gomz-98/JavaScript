
const{test,expect}=require('@playwright/test');
test('Place order',async({page})=>{

    await page.goto('https://automationexercise.com');

    /*Click on 'Signup / Login' button create new user under
    New user signup option by entering the required details and verify the account created*/
    
    await page.locator('//a[@href="/login"]').click();
    await page.locator('//input[@placeholder="Name"]').fill("Gomathi");
    await page.locator('(//input[@placeholder="Email Address"])[2]').fill("gomz.98.thi@gmail.com");
    await page.locator('(//button[@type="submit"])[2]').click();

    //*click on sign out*/

    await page.locator('//a[@href="/logout"]');

    /*Click on 'Signup / Login' button and 
    enter valid login credentials and click login button and verify the logged in user*/

    await page.locator('(//input[@placeholder="Email Address"])[1]').fill("gomz.98.thi@gmail.com");
    await page.locator('//input[@placeholder="Password"]').fill("Goms@1998");
    await page.locator('(//button[@type="submit"])[1]').click();

    //clicks products -> category -> selects Kids//

    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
    await page.getByText("Category").click();
    await page.locator('(//a[@data-toggle="collapse"])[3]').click();

    /*selects brand as Allen Solly Junior -> select product as
     "Sleeveless Unicorn Patch Gown - Pink" and clicks view product*/

     await page.locator('//a[@href="/brand_products/Allen Solly Junior"]').click();
     await page.getByText('Sleeveless Unicorn Patch Gown - Pink')
     await page.locator('//a[@href="/product_details/19"]').click();

    //increase the quantity by 3 and click on add to cart and 
    //verify the order is placed.and clicks on continue shopping

    await page.locator('//input[@value="1"]').fill('3');
    await page.locator('//div[@id="cartModal"]');
    await page.getByText('View Cart');
    await page.getByText('Continue Shopping');

    /*Clicks on products and search for "Fancy Green Top" 
    clicks on Add to cart in the same windows itself.*/

    await page.locator('(//a[@href="/products"])[1]').click();
    await page.locator('//input[@id="search_product"]').fill('Fancy Green Top');
    await page.locator('//button[@id="submit_search"]').click();
    await page.locator('//a[@href="/product_details/8"]').click();
    await page.locator('//button[@type="button"]').click();

    //clicks cart option and verify the checked out products //

    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();

    //clicks on proceed to checkout and verify the delivery address then click on Place order//

    await page.locator('//a[@class="btn btn-default check_out"]').click();
    await page.locator('//*[@id="cart_items"]/div/div[7]/a').click();

    //fill the payment details and click on "pay and confirm" buttom//

    await page.locator('//input[@name="name_on_card"]').fill('Gomathi M');
    await page.locator('//input[@name="card_number"]').fill('4578 5689 2145 6589');
    await page.locator('//input[@name="cvc"]').fill('658');
    await page.locator('//input[@name="expiry_month"]').fill('06');
    await page.locator('//input[@name="expiry_year"]').fill('2035');
    await page.locator('//button[@id="submit"]').click();

    // Click 'Download Invoice' button and
    //  verify invoice is downloaded successfully. and clicks on continue button 

    await page.locator('//*[@id="form"]/div/div/div/a').click();
    await page.locator('//*[@id="form"]/div/div/div/div/a').click();

    //click logout and verify you logged out successfully

    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[4]/a').click();

    

    })
