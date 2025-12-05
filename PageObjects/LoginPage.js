 class LoginPage{


    constructor(page){


        this.page = page
        this.userName = page.locator("#userEmail");
        this.Loginbtn = page.locator("[name='login']");
        this.passWord = page.locator("#userPassword");
     

    }

    async validLogin(UserName,Password){

        await this.userName.fill(UserName);
        await this.passWord.fill(Password);
        await this.Loginbtn.click();
    }

    async goto(){

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    

}

module.exports = LoginPage;