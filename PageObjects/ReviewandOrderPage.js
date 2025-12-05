const { expect } = require("@playwright/test");
class ReviewOrderPage{


    constructor (page){

        this.page = page
        this.checkout = page.locator("text=Checkout");
        this.country= page.locator("[placeholder*= Country]");
        this.countrydropdown = page.locator(".ta-results");
        this.submitbtn = page.locator("[class*= submit]");
        this.successmsg = page.locator("[class*= hero-primary]");
        this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");
        this.myorder= page.locator("label[routerlink*=myorders]");
        this.orderrows = page.locator("tbody tr");

    }

    async reviewandvalidateOrder(){

        await this.checkout.click();
        
          await this.country.pressSequentially("ind");
        
          const dropdown = await this.countrydropdown
        
          await dropdown.waitFor();
          const optioncount = await dropdown.locator("button").count();
        
          for(let i=0; i<optioncount; i++){
        
           const  text=  await dropdown.locator("button").nth(i).textContent();
        
           if(text === " India"){
        
            await dropdown.locator("button").nth(i).click();
             break;
           }
          }

         
        
          
            }


     async Submitandvalidatesuccesspage(){
            
         await this.submitbtn.click();
        
         await   expect(this.successmsg).toHaveText(" Thankyou for the order. ");
        
           const orderid= await this.orderID.textContent();
        console.log(orderid);
        
        await this.myorder.click();
        
         const rows= await this.orderrows;
        
        for(let i=0; i< await rows.count(); i++){
        
            const rowid = await rows.nth(i).locator("th").textContent();
            if(orderid === (rowid)){
        
        console.log("Order Id Found")

          }
    }
}
}
module.exports= ReviewOrderPage;
    
