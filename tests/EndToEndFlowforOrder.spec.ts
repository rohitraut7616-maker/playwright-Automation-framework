import {test , expect} from "@playwright/test"
//const {LoginPage}= require ('../PageObjects/LoginPage');
import LoginPage from '../PageObjects/LoginPage';
import ReviewOrderPage from '../PageObjects/ReviewandOrderPage';
import DashboardPage from '../PageObjects/DashboardPage';

// JSON > String > Object
const dataset = JSON.parse(JSON.stringify(require('../TestData/EndToEndFlowforOrderTestData.json')));

test ('@web OrderItemFromAmazon', async({ browser}) => {

// New Browser and Page Initialization

 const context = await browser.newContext();

 const page = await context.newPage();

//need to create POMmnager file for object creation
 const loginPage  = new LoginPage(page);
 const Revieworderpage = new ReviewOrderPage(page);
 const dashboardPage = new DashboardPage(page);

 await loginPage.goto();
 await  loginPage.validLogin(dataset.userName,dataset.passWord);
 await dashboardPage.SerachProductndAddtoCart(dataset.productName);
 await Revieworderpage.reviewandvalidateOrder();
 await Revieworderpage.Submitandvalidatesuccesspage();

});

