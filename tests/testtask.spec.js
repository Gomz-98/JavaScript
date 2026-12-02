
import { test, expect } from "@playwright/test";

test("Find Mobiles link", async ({ page }) => {

    await page.goto("https://www.amazon.in");

    const mobiles = page.locator("//a[contains(normalize-space(), 'Mobiles')]");

    console.log("Number of matches:", await mobiles.count());

    console.log("Text:", await mobiles.first().innerText());

    console.log("URL:",await mobiles.first().getAttribute("href"));

    await expect(mobiles.first()).toBeVisible();

    await mobiles.first().click();

});