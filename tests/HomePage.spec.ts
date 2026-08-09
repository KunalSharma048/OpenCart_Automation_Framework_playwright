import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { TestConfig } from "../test.config";
import { HomePageConstants } from "../constants/HomePageConstants";

const testConfig = new TestConfig();


test.describe("Home Page Test",async()=>{
    let homePage: HomePage;

    test.beforeEach(async({page})=>{
         await page.goto(testConfig.appUrl);
         homePage = new HomePage(page);

    })

    test("Verify title of Home Page",async({page})=>{
        
        const isHomePage = await homePage.verifyHomePageTitle();
        expect(isHomePage).toBeTruthy();
    })
    test("verify Navbar is displayed in correct order",async({page})=>{
        await homePage.validateNavbarItem(HomePageConstants.NAVBAR_ITEMS);
    })
})