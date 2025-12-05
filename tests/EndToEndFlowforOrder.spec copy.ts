import {test , expect} from "@playwright/test"
//const {LoginPage}= require ('../PageObjects/LoginPage');
import LoginPage from '../PageObjects/LoginPage';

// JSON > String > Object
const dataset = JSON.parse(JSON.stringify(require('../TestData/EndToEndFlowforOrderTestData.json')));

test ('OrderItemFromAmazon', async({ browser}) => {

// New Browser and Page Initialization

 const context = await browser.newContext();

 const page = await context.newPage();

// Objects
 


 // this is base loactor having product name and add to cart btn
 
 
   const products = page.locator(".card-body");
         const cart = page.locator("[routerlink *= 'cart']");
 const addcartitems = page.locator("div li");

 const loginPage  = new LoginPage(page);

 loginPage.goto();
 loginPage.validLogin(dataset.userName,dataset.passWord);



 // Actions
    

   // await userName.fill("");
  
  
    await products.first().waitFor(); // waiting till first product displayed
    console.log (await products.allTextContents()); // geting product text and printing in consol

    // Search product and Add it to cart

    const count = await products.count(); // getting count of products
    for (let i=0; i < count; i++){

        if(dataset.productName === await products.nth(i).locator("b").textContent()){ // comparing product name in loop

            await products.nth(i).locator("text = Add To Cart").click(); // clicking on add to cart  here we used locator chaining strategy
            break;

        }

    }

   await cart.click();

   await addcartitems.first().waitFor();

  const itemvalue= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   
  expect(itemvalue).toBeTruthy();

  await page.locator("text=Checkout").click();

  await page.locator("[placeholder*= Country]").pressSequentially("ind");

  const dropdown = await page.locator(".ta-results");

  await dropdown.waitFor();
  const optioncount = await dropdown.locator("button").count();

  for(let i=0; i<optioncount; i++){

   const  text=  await dropdown.locator("button").nth(i).textContent();

   if(text === " India"){

    await dropdown.locator("button").nth(i).click();
     break;
   }
  }

  await page.locator("[class*= submit]").click();

 await   expect( page.locator("[class*= hero-primary]")).toHaveText(" Thankyou for the order. ");

   const orderid= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderid);

await page.locator("label[routerlink*=myorders]").click();

 const rows= await page.locator("tbody tr");

for(let i=0; i< await rows.count(); i++){

    const rowid = await rows.nth(i).locator("th").textContent();
    if(orderid === (rowid)){

console.log("Order Id Found")
    }
}

});

