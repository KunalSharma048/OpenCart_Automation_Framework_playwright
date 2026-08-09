import { test } from "@playwright/test";
import { TestConfig } from "../test.config";
import { RegistrationPage } from "../pages/RegistrationPage";
import { HomePage } from "../pages/HomePage";
import { readJsonData } from "../utils/ReadJsonData";




const testConfig= new TestConfig();
const registrationData = readJsonData("data/Registration.json") ;

test.describe("Registration Page Test",async()=>{
    let registrationPage: RegistrationPage;
    let homePage: HomePage;

    test.beforeEach(async({page})=>{

        await page.goto(testConfig.appUrl);
        registrationPage = new RegistrationPage(page);
        homePage = new HomePage(page);

    })

    test.only("Validate Registration functionality",async({page})=>{

        await homePage.clickOnMyAccount();
        await homePage.clickOnRegister();
        await registrationPage.fillRegistrationForm(
            registrationData.firstName,
            registrationData.lastName,
            registrationData.email,
            registrationData.password
        );
        await registrationPage.submitRegistrationFormButton();
    })

})