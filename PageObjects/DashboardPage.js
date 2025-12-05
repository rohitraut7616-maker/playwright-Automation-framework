
//const { expect } = require("@playwright/test");
class DashboardPage{



    constructor (page){

         this.page = page
         this.products = page.locator(".card-body");
         this.cart = page.locator("[routerlink *= 'cart']");
         this.addcartitems = page.locator("div li");

    }

    async SerachProductndAddtoCart(productName){

         await this.products.first().waitFor(); // waiting till first product displayed
    console.log (await this.products.allTextContents()); // geting product text and printing in consol

            // Search product and Add it to cart
        
            const count = await this.products.count(); // getting count of products
            for (let i=0; i < count; i++){
        
                if(productName === await this.products.nth(i).locator("b").textContent()){ // comparing product name in loop
        
                    await this.products.nth(i).locator("text = Add To Cart").click(); // clicking on add to cart  here we used locator chaining strategy
                    break;
        
                }
        
            }
        
           await this.cart.click();
        
           await this.addcartitems.first().waitFor();
        
          const itemvalue= await this.page.locator("h3:has-text('ZARA COAT 3')").isVisible();
           
          //expect(itemvalue).toBeTruthy();
    }
}

module.exports = DashboardPage;