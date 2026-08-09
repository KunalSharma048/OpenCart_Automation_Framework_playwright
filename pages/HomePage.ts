import {Page,Locator,expect} from "@playwright/test"

export class HomePage{
    private readonly page:Page

    //locators
    private readonly lnkmyaccount:Locator;
    private readonly lnkregister: Locator;
    private readonly lnklogin: Locator;
    private readonly txtSearches: Locator;

    constructor(page:Page){
        this.page=page;
        this.lnkmyaccount= page.locator("//span[normalize-space()='My Account']");
        this.lnkregister=page.locator("//a[normalize-space()='Register']");
        this.lnklogin=page.locator("//a[normalize-space()='Login']");
        this.txtSearches=page.locator("//input[@placeholder='Search']");
    }


    //Validate if Home Page Exist or not
    async verifyHomePageTitle(){
        let title : string= await this.page.title();
        if(title==="Your Store"){
            return true;
        }else{
            return false;
        }
    }

    async validateNavbarItem(navbarItem:string[]){
        for(const item of navbarItem){
            const navbarItemLocator= this.page.locator(`//a[normalize-space()='${item}']`);
            await expect(navbarItemLocator).toBeVisible();
            await expect(navbarItemLocator).toHaveText(item);
            await expect(navbarItemLocator).toBeEnabled();
        }
    }

    async clickOnMyAccount(){
        await this.lnkmyaccount.waitFor({state:"visible"});
        await this.lnkmyaccount.click();
    }
    async clickOnRegister(){
        await this.lnkregister.waitFor({state:"visible"});
        await this.lnkregister.click();
    }



}