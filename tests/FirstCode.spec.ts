import {test , expect  } from "@playwright/test";



test('fIRST TITLE', async({browser}) =>{

//const username =page.locator("#username");
   const context = await browser.newContext();

 const page = await context.newPage();
 //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 
//  await page.locator("#userEmail").fill("");
//  await page.locator("#userEmail").fill("rohitraut7616@gmail.com");

 
//  await page.locator("#userPassword").fill("Rohit@123");
//  await page.locator("[name='login']").click();
// // await expect(page.locator(".card-body b").first()).toContainText("ZARA COAT");

//  //console.log(await page.locator(".card-body b").first().textContent());

//  //await page.waitForLoadState("networkidle");
//   console.log (await page.locator(".card-body b").allTextContents());
 

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");


const doclink = page.locator(".blinkingText").first();
// await username.fill("");
// await page.locator("#username").fill("rahulshettyacademy");
// await page.locator("#password").fill("");
// await page.locator("#password").fill("learning");
// await page.locator(".checkmark").nth(1).isChecked();
// await page.locator(".checkmark").nth(1).click();
// await page.locator("#okayBtn").click();

// const dropdown = page.locator("select.form-control");
// await dropdown.selectOption("Teacher");
// await page.locator("#terms").click();
// await page.locator("#signInBtn").click();
// await expect (page.locator(".card-title").first()).toHaveText("iphone X");

//await expect (doclink).toHaveAttribute('class','blinkingText');

const [newPage]= await Promise.all([
await context.waitForEvent('page'),
await doclink.click()


])

 console.log(await newPage.locator(".red").first().textContent());




 





});


test ('without browser fixture', async({page}) =>{

await page.goto("https://google.com");
await expect(page).toHaveTitle("Google");

});

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })