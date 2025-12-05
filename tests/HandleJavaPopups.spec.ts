import {test, expect} from "@playwright/test"

test ("Javapopus handling" ,async ({page})=> {
    

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

   // await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers/");

    //await page.goBack();

    //await page.goForward();

     expect ( await page.locator("#displayed-text").isVisible());
 await page.locator("#displayed-text").screenshot({path : "HandleJavaPopups.spec.ts/partial.png"});

    await page.locator("#hide-textbox").click();
  if(  expect ( await page.locator("#displayed-text").isHidden())){

console.log("Element hide");
  }

await page.locator("#mousehover").hover();

await page.locator("#confirmbtn").click();

await page.screenshot( {path : "HandleJavaPopups.spec.ts/confirm.png"});



page.on ('dialog', dialog => dialog.accept);




} );