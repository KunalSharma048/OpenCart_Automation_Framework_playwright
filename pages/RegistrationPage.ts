import { Page, Locator } from "@playwright/test";

export class RegistrationPage{

 private readonly page:Page;
 private readonly firstName:Locator;
 private readonly lastName: Locator;
 private readonly email:Locator;
 private readonly password:Locator;
 private readonly termsCheckbox:Locator;
 private readonly submitButton:Locator;


 constructor(page:Page){
    this.page=page;
    this.firstName=page.locator("//input[@id='input-firstname']");
    this.lastName=page.locator("//input[@id='input-lastname']");
    this.email=page.locator("//input[@id='input-email']");
    this.password=page.locator("//input[@id='input-password']");
    this.termsCheckbox=page.locator("//input[@name='agree']");
    this.submitButton=page.locator("//button[normalize-space()='Continue']");

 }

 async fillRegistrationForm(firstName:string,lastName:string,email:string,password:string){
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.termsCheckbox.check();
 }

 async submitRegistrationFormButton(){
    await this.submitButton.waitFor({ state: "visible" });
    await this.submitButton.click();
 }








}