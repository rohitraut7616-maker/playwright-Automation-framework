import {test, expect} from "@playwright/test"

test.only( "Visual Test" , async ({page})=>   


{

await page.goto("https://google.com/")   ;
 expect(await page.screenshot()).toMatchSnapshot("landing.png");

});



